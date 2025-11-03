// nav-one\screens\news-detail.js
import { ScrollView, Box, Image, Heading, Text, Center } from "native-base";
import { Header } from "../components";

const NewsDetail = ({ route }) => {
   // Get the params
   const params = route.params.item;
   
   return (
       <>
           <Header title={"News Detail"} withBack="true" />
           <ScrollView flex={1} bg="white">
               <Box p={"4"}>
                   {/* News Image */}
                   <Image
                       source={{ uri: params.detailImage || params.image }}
                       alt={params.title}
                       w="100%"
                       h="200px"
                       borderRadius="10"
                       mb="4"
                       resizeMode="cover"
                   />
                   
                   {/* News Title */}
                   <Heading size="lg" mb="3" textAlign="center" color="primary.600">
                       {params.title}
                   </Heading>
                   
                   {/* News Content */}
                   <Box bg="gray.50" p="4" borderRadius="10" mb="4">
                       <Text fontSize="md" lineHeight="lg" textAlign="justify">
                           {params.detailContent || params.content}
                       </Text>
                   </Box>
                   
                   {/* Additional Information */}
                   <Box bg="blue.50" p="3" borderRadius="8" borderLeftWidth="4" borderLeftColor="primary.500">
                       <Text fontSize="sm" color="gray.600" fontStyle="italic">
                           Sumber: Telkom University Surabaya
                       </Text>
                       <Text fontSize="xs" color="gray.500" mt="1">
                           Dipublikasikan pada: {new Date().toLocaleDateString('id-ID')}
                       </Text>
                   </Box>
               </Box>
           </ScrollView>
       </>
   );
};

export default NewsDetail;