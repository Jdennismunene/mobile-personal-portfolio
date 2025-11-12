import left from '@/assets/images/arrow-left.png';
import email from '@/assets/images/email.png';
import menu from '@/assets/images/menu.png';
import user from '@/assets/images/user.png';
import { useRouter } from 'expo-router';
import { Image, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const Contact = () => {
    const router = useRouter();
  return (
    <SafeAreaView className='flex-1 bg-gray-700'>
        <View className='flex flex-row items-center justify-between mt-6 mx-4'>
            <TouchableOpacity onPress={() => router.push('/Projects')} className='bg-teal-100 rounded-full'>
                <Image source={left} resizeMode='contain' className='w-10 h-10' />
            </TouchableOpacity>
            <Text className='text-3xl font-bold text-white'>Contact</Text>
            <Image source={menu} resizeMode='contain' className='w-10 h-10' />
        </View>
        <View className='mt-4 flex flex-col items-center gap-2'>
            <Text className='text-xl text-white font-bold'>Get in Touch..</Text>
            <Text className='text-lg text-white mx-3'>You can reach me out by filling the form below for a connect.</Text>
        </View>
        <View className='mt-8 mx-6 flex flex-col gap-7'>
            <View className='flex flex-row gap-2 items-center border border-1 border-teal-200 px-4 py-2 rounded-xl'>
                <Image source={user} resizeMode='contain' className='w-10 h-10' />
                <TextInput placeholder='Enter full name' className='text-xl font-sans font-bold' />
            </View>
            <View className='flex flex-row gap-2 items-center border border-1 border-teal-200 px-4 py-2 rounded-xl'>
                <Image source={email} resizeMode='contain' className='w-10 h-10' />
                <TextInput placeholder='Enter email' className='text-xl font-sans font-bold' />
            </View>
            <View className='flex flex-row gap-2 items-center border border-1 border-teal-200 px-4 pt-2 pb-24 rounded-xl'>
                <TextInput placeholder='Enter message' className='text-xl font-sans font-bold' />
            </View>
        </View>
        <TouchableOpacity className='bg-teal-100 mt-6 items-center py-2 px-10 rounded-xl' style={{alignSelf: 'center'}}>
            <Text className='text-xl font-semibold'>Submit</Text>
        </TouchableOpacity>
        <Text className='relative top-24 text-white text-xl' style={{alignSelf: 'center'}}>©mobile developer dennis munene. 2025.</Text>
    </SafeAreaView>
  )
}

export default Contact