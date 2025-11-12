import dennis from '@/assets/images/dennis.png';
import { useRouter } from 'expo-router';
import { Image, Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const SplashScreen = () => {
  const router = useRouter();
  return (
    <SafeAreaView className="bg-gray-700 flex-1 justify-center items-center gap-3">
      <Image source={dennis} resizeMode="contain" className="w-72 h-72 rounded-full drop-shadow-lg bg-teal-100" />
      <Text className='text-4xl font-bold text-black pt-4'>*Dennis Munene*</Text>
      <TouchableOpacity onPress={() => router.push('/About')} className='bg-teal-100 items-center mt-4 py-3 px-3 rounded-xl'>
        <Text className='text-xl font-semibold'>Click To Continue.</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

export default SplashScreen
