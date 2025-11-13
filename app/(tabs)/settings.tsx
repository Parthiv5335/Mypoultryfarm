import { View, Text, Platform, Alert, TextInput, Modal, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/Button';
import { useState } from 'react';
import { exportAllData, importData } from '@/lib/database';
import { encryptBackup, decryptBackup, EncryptedBackup } from '@/lib/crypto';
import PreviewUnavailable from '@/components/PreviewUnavailable';

// Dynamically import native modules to prevent crashing on web
const Sharing = Platform.OS === 'web' ? null : require('expo-sharing');
const FileSystem = Platform.OS === 'web' ? null : require('expo-file-system');
const DocumentPicker = Platform.OS === 'web' ? null : require('expo-document-picker');

export default function SettingsScreen() {
  const { session, signOut } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [passphrase, setPassphrase] = useState('');
  const [action, setAction] = useState<'backup' | 'restore' | null>(null);
  const [restoreFile, setRestoreFile] = useState<any | null>(null);

  const handleBackup = async () => {
    if (!session || !FileSystem || !Sharing) return;
    setIsLoading(true);
    try {
      const data = await exportAllData(session.phone);
      const encryptedData = await encryptBackup(data, passphrase, session.phone);
      
      const date = new Date().toISOString().split('T')[0];
      const filename = `MyPoultryBackup_${session.phone}_${date}.json.enc`;
      const uri = FileSystem.documentDirectory + filename;

      await FileSystem.writeAsStringAsync(uri, encryptedData, { encoding: FileSystem.EncodingType.UTF8 });
      
      if (!(await Sharing.isAvailableAsync())) {
        Alert.alert('Sharing not available', 'Could not open share sheet.');
        return;
      }
      await Sharing.shareAsync(uri);
    } catch (error: any) {
      Alert.alert('Backup Failed', error.message);
    } finally {
      setIsLoading(false);
      setModalVisible(false);
      setPassphrase('');
    }
  };

  const handleSelectRestoreFile = async () => {
    if (!DocumentPicker) return;
    try {
      const result = await DocumentPicker.getDocumentAsync({ type: 'application/json' });
      if (result.canceled === false && result.assets && result.assets.length > 0) {
        setRestoreFile(result.assets[0]);
        setAction('restore');
        setModalVisible(true);
      }
    } catch (error: any) {
      Alert.alert('Error', 'Could not select file.');
    }
  };

  const handleRestore = async () => {
    if (!restoreFile || !session || !FileSystem) return;
    setIsLoading(true);
    try {
      const fileContent = await FileSystem.readAsStringAsync(restoreFile.uri);
      const backupData = JSON.parse(fileContent) as EncryptedBackup;
      
      const decryptedData = await decryptBackup(backupData, passphrase);

      Alert.alert(
        'Confirm Restore',
        'Choose how to restore your data. "Replace" will delete all current data before importing.',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Merge', onPress: () => performImport(decryptedData, 'merge') },
          { text: 'Replace', style: 'destructive', onPress: () => performImport(decryptedData, 'replace') },
        ]
      );

    } catch (error: any) {
      Alert.alert('Restore Failed', error.message);
    } finally {
      setIsLoading(false);
      setModalVisible(false);
      setPassphrase('');
      setRestoreFile(null);
    }
  };

  const performImport = async (data: any, mode: 'merge' | 'replace') => {
    if (!session) return;
    try {
      await importData(data, mode, session.phone);
      Alert.alert('Restore Complete', 'Data has been restored. The app will now sign you out to reload.', [
        { text: 'OK', onPress: signOut }
      ]);
    } catch (error: any) {
      Alert.alert('Import Error', error.message);
    }
  };

  const onModalSubmit = () => {
    if (action === 'backup') handleBackup();
    if (action === 'restore') handleRestore();
  };

  if (Platform.OS === 'web') {
    return <PreviewUnavailable />;
  }

  return (
    <SafeAreaView className="flex-1 bg-light-beige p-6">
      <View className="items-center mb-8">
        <Text className="text-2xl font-inter-bold text-text-primary">{session?.name}</Text>
        <Text className="text-base font-inter-medium text-text-secondary mt-1">{session?.phone}</Text>
      </View>

      <View className="space-y-4">
        <Button label="Backup Data" variant="primary" onPress={() => { setAction('backup'); setModalVisible(true); }} isLoading={isLoading && action === 'backup'} />
        <Button label="Restore from Backup" variant="secondary" onPress={handleSelectRestoreFile} isLoading={isLoading && action === 'restore'} />
      </View>

      <View className="flex-1" />
      <Button label="Sign Out" onPress={signOut} variant="secondary" />
      <View className="h-4" />

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View className="flex-1 justify-center items-center bg-black/50 p-6">
          <View className="bg-white rounded-lg p-6 w-full">
            <Text className="text-lg font-inter-bold text-text-primary mb-2">Enter Passphrase</Text>
            <Text className="text-text-secondary mb-4">This passphrase encrypts your backup. Do not forget it.</Text>
            <TextInput
              className="bg-light-beige h-12 rounded-lg px-4 font-inter-medium border border-black/10"
              placeholder="Your secret passphrase"
              secureTextEntry
              value={passphrase}
              onChangeText={setPassphrase}
            />
            <View className="flex-row space-x-4 mt-6">
              <View className="flex-1">
                <Button label="Cancel" variant="secondary" onPress={() => setModalVisible(false)} />
              </View>
              <View className="flex-1">
                <Button label="Confirm" onPress={onModalSubmit} isLoading={isLoading} />
              </View>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
