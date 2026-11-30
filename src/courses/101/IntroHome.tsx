import { useMemo, useState } from 'react'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import type { Lesson } from '../../config/ConfigTypes'
import { defaultConfig } from '../../config/DefaultConfig'

type Props = {
  lessons: Lesson[]
}

export default function IntroHome(props: Props) {
  const [lesson, setLesson] = useState("");

  useMemo(() => {
    fetch(`/lessons/${defaultConfig.lessons[0].path}`).then((response) => response.text()).then((text) => {
      setLesson(text);
    });
  }, []);

  return (
    <>
      <Markdown remarkPlugins={[remarkGfm]}>{lesson}</Markdown>
    </>
  )
}
