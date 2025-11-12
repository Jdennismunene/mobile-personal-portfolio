import left from '@/assets/images/arrow-left.png'
import menu from '@/assets/images/menu.png'
import { useRouter } from 'expo-router'
import { Image, Text, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import ProgressBar from './component/ProgressBar.jsx'

const Skills = () => {
    const router = useRouter();
  return (
    <SafeAreaView className='flex-1 bg-gray-700'>
        <View className='flex flex-row items-center justify-between mt-6 mx-4'>
            <TouchableOpacity onPress={() => router.push('/About')} className='bg-teal-100 rounded-full'>
                <Image source={left} resizeMode='contain' className='w-10 h-10' />
            </TouchableOpacity>
            <Text className='text-3xl font-bold text-white'>Skills</Text>
            <TouchableOpacity>
                <Image source={menu} resizeMode='contain' className='w-10 h-10' />
            </TouchableOpacity>
        </View>
        <Text className='text-xl text-white mx-6 mt-6'>I am a passionate mobile and website developer with the dream of coming up with solutions.</Text>
        <View className='mt-6 flex flex-col gap-2'>
            <Text className='text-2xl text-white font-bold mx-6'>Mobile Development.</Text>
            <ProgressBar label="React Native" percentage={80} />
        </View>
        <View className='mt-6 flex flex-col gap-2'>
            <Text className='text-2xl text-white font-bold mx-6'>Frontend Development.</Text>
            <View className='my-2'>
                <ProgressBar label="Html" percentage={90}  />
            </View>
            <View className='my-2'>
                <ProgressBar label="Css" percentage={80}  />
            </View>
            <View className='my-2'>
                <ProgressBar label="React.js" percentage={85} />
            </View>
        </View>
        <View className='mt-6 flex flex-col gap-2'>
            <Text className='text-2xl text-white font-bold mx-6'>Backend Development.</Text>
            <View className='my-2'>
                <ProgressBar label="Node.js" percentage={70}  />
            </View>
            <View className='my-2'>
                <ProgressBar label="Express.js" percentage={70}  />
            </View>
            <View className='my-2'>
                <ProgressBar label="MongoDb" percentage={65} />
            </View>
        </View>
        <TouchableOpacity onPress={() => router.push('/Projects')} className='bg-teal-100 mt-6 items-center py-2 px-2 rounded-xl' style={{alignSelf: 'center'}}>
            <Text className='text-xl font-semibold'>Click To Continue..</Text>
        </TouchableOpacity>
    </SafeAreaView>
  )
}

export default Skills