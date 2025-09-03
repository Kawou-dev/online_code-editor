import { Box, HStack } from "@chakra-ui/react"
import { Editor } from "@monaco-editor/react"
import { useRef, useState } from "react"
import LanguageSelector from "./LanguageSelector"
import { CODE_SNIPPETS } from "../Constaints"
import Output from "./Output"


const EditorCode = () => {


   const editorRef = useRef()
   const [value, setValue] = useState("")
   const [language, setLanguage] = useState('javascript')


   const onSelect = (language) => {
      setLanguage(language)
      setValue(CODE_SNIPPETS[language])
   } 

    const onMount =  (editor) => {
            editorRef.current = editor ; 
            editor.focus() ; 
    }


  return (
     <Box >

      <HStack spacing={4}>
            <Box w='50%'>
            <LanguageSelector language={language} onSelect={onSelect}  />
            <Editor value={value} onChange={(value) => setValue(value)}  onMount={onMount} 
            height="75vh" theme="vs-dark" language={language}  defaultValue={CODE_SNIPPETS[language]} />
            </Box>
            <Output  editorRef={editorRef} language={language}  />

      </HStack>
      
     </Box>
  )
}

export default EditorCode