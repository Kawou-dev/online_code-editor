import { Box, Button, Menu, MenuButton, MenuItem, MenuList, Text } from '@chakra-ui/react'
import { LANGUAGE_VERSIONS } from '../Constaints'

const ACTIVE_COLOR = "blue.400";


const languages  = Object.entries(LANGUAGE_VERSIONS)

const LanguageSelector = ({language ,onSelect}) => {
 
  return (
    <Box mb={2} ml={4}>
        <Text  mb={2} fontSize="lg"  >  Language</Text>
        <Menu>
  <MenuButton as={Button} > {language}</MenuButton>
  <MenuList>
    {languages.map(([lang , version]) => (
      <MenuItem
      color={lang === language ? ACTIVE_COLOR : ""}
      bg={lang === language ? "gray.900" : "transparent"}
           _hover={{
                color: ACTIVE_COLOR,
                bg: "gray.900",
              }}
      
      key={lang} onClick={() => onSelect(lang)} > {lang} 
          &nbsp;
          <Text as="span" color={'gray.500'} >({version}) </Text>      
        </MenuItem>
         
    ))}
    
      
   
  </MenuList>
</Menu>

    </Box>
  )
}

export default LanguageSelector