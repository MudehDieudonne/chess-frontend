import { Text, View } from 'react-native';

export default function Index() {
  const foo = 123;
  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
      }}
    >
      <Text>Welcome to ChessyLand</Text>
    </View>
  );
}
