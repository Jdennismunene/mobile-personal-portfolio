import { Text, View } from 'react-native'

const ProgressBar = ({label, percentage}) => {
  return (
    <>
        <Text className='text-xl mx-6 text-white font-semibold'>*{label}*</Text>
        <View className='flex flex-row'>
         <View className='h-4 bg-gray-300 rounded-full w-[85%] mx-6'>
            <View className='h-4 bg-teal-200 rounded-full' style={{width: `${percentage}%`}} />
            <Text className='text-white font-bold'>{percentage}%</Text>
        </View>
        </View>
    </>
  )
}

export default ProgressBar