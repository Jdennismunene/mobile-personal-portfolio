import left from '@/assets/images/arrow-left.png';
import food_delivery from '@/assets/images/delivery.jpg';
import hotel_booking from '@/assets/images/hotel.jpg';
import menu from '@/assets/images/menu.png';
import { useRouter } from 'expo-router';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const Projects = () => {
    const router = useRouter();
  return (
    <SafeAreaView className='flex-1 bg-gray-700'>
        <View className='flex flex-row items-center justify-between mt-6 mx-4'>
            <TouchableOpacity onPress={() => router.push('/Skills')} className='bg-teal-100 rounded-full'>
                <Image source={left} resizeMode='contain' className="w-10 h-10" />
            </TouchableOpacity>
            <Text className='text-3xl font-bold text-white'>Projects</Text>
            <Image source={menu} resizeMode='contain' className='w-10 h-10' />
        </View>
        <View className='flex flex-col items-center mt-4 gap-2'>
            <Text className='text-xl text-white font-bold'>What I have done?</Text>
            <Text className='text-lg text-white mx-2'>Below is a just a UI card of some of the projects am still on to.</Text>
        </View>
        <View className='mt-4 mx-4'>
            <Text className='text-2xl text-white font-bold my-2' style={{alignSelf: 'center'}}>*Food Delivery System*</Text>
                <View className='border border-1 border-teal-200 rounded-full w-48 h-48 items-center justify-center' style={{alignSelf: 'center'}}>
                    <Image source={food_delivery} resizeMode='contain' className='w-40 h-40 rounded-full' />
                </View>
                <Text className='mx-auto text-lg text-white'>This system is created to aid in delivery of foods and eatable stuffs from different restaurants to home places.</Text>
        </View>
        <View className='mt-4 mx-4'>
            <Text className='text-2xl text-white font-bold my-2' style={{alignSelf: 'center'}}>*Hotel Booking System*</Text>
                <View className='border border-1 border-teal-200 rounded-full w-48 h-48 items-center justify-center' style={{alignSelf: 'center'}}>
                    <Image source={hotel_booking} resizeMode='contain' className='w-40 h-40 rounded-full' />
                </View>
                <Text className='mx-auto text-lg text-white'>This system is created to aid in booking of hotels for accommodation and luxury in the city of Voi.</Text>
        </View>
        <TouchableOpacity onPress={() => router.push('/Contact')} className='bg-teal-100 mt-4 items-center py-2 px-2 rounded-xl' style={{alignSelf: 'center'}}>
            <Text className='text-xl font-semibold'>Click To Continue..</Text>
        </TouchableOpacity>
    </SafeAreaView>
  )
}

export default Projects