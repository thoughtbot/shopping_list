import React from 'react'
import {useContent} from '@thoughtbot/superglue'

const PostsIndex = () => {
  const {greeting} = useContent()

  return (
    <h1> {greeting}</h1>
  )
}

export default PostsIndex
