import { StyleSheet, View } from 'react-native';
import { Calculator } from '@/components/calculator';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Calculator />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
