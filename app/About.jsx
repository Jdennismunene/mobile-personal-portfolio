import about_img from '@/assets/images/about.png'
import down from '@/assets/images/arrow-down.png'
import left from '@/assets/images/arrow-left.png'
import cv from '@/assets/images/cv.png'
import github from '@/assets/images/github.png'
import instagram from '@/assets/images/instagram.png'
import linkedin from '@/assets/images/linkedin.png'
import { useRouter } from 'expo-router'
import { Image, Text, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const About = () => {
    const router = useRouter();
  return (
    <SafeAreaView className='flex-1 bg-gray-700'>
        <View className='flex flex-row items-center justify-between mt-6 mx-4'>
            <TouchableOpacity onPress={() => router.push('/')} className='bg-teal-100 rounded-full'>
                <Image source={left} resizeMode='contain' className='w-10 h-10' />
            </TouchableOpacity>
            <Text className='text-3xl font-bold text-white'>About</Text>
            <TouchableOpacity>
                <Image source={cv} resizeMode='contain' className='w-10 h-10' />
            </TouchableOpacity>
        </View>
            <Image source={about_img} resizeMode='contain' className='w-56 h-64 rounded-xl bg-teal-100 mx-20 drop-shadow-lg mt-6' />
            <View className='mt-4'>
                <Text className='text-xl text-white mx-6'>Hello 👋, my name is Dennis Munene, a <Text className='font-bold text-black'>Mobile Developer</Text>, <Text className='font-bold text-black'>Frontend Developer</Text> and an aspiring complete <Text className='font-bold text-black'>Fullstack Developer</Text>. Am a student at the Kirinyaga University where i pursue a course in Information Technology. I am a Third Year Student and fully born again Christian.</Text>
            </View>
            <TouchableOpacity className='flex flex-row items-center bg-teal-100 w-48 justify-center items-center mx-24 mt-6 rounded-full py-2'>
                <Text className='text-xl font-bold'>Download Cv</Text>
                <Image source={down} resizeMode='contain' className='w-10 h-10' />
            </TouchableOpacity>
            <View className='mt-6 flex flex-col items-center'>
                <Text className='text-2xl text-white font-bold'>*Social Media Handles..*</Text>
                <View className='flex flex-row items-center gap-4 mt-5'>
                    <TouchableOpacity className='bg-teal-300 rounded-full'>
                        <Image source={instagram} resizeMode='contain' className='w-16 h-16' />
                    </TouchableOpacity>
                    <TouchableOpacity className='bg-teal-300 rounded-full'>
                        <Image source={linkedin} resizeMode='contain' className='w-16 h-16' />
                    </TouchableOpacity>
                    <TouchableOpacity className='bg-teal-300 rounded-full'>
                        <Image source={github} resizeMode='contain' className='w-16 h-16' />
                    </TouchableOpacity>
                </View>
                <TouchableOpacity onPress={() => router.push('/Skills')} className='mt-6 bg-teal-100 py-2 px-2 rounded-lg'>
                    <Text className='text-xl font-semibold'>Click To Continue..</Text>
                </TouchableOpacity>
            </View>
    </SafeAreaView>
  )
}

export default About