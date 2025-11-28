import {useForm } from 'react-hook-form';

export default function PostForm({locaties = []}){
  const {register, handleSubmit, reset} = useForm();

  const onSubmit = (values) => {
    console.log(JSON.stringify(values))
    reset()
  }

  return(
    pass
  )
}