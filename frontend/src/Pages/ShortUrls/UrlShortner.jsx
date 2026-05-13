
import { Stack, TextInput, Button, Text } from '@mantine/core';
import { useEffect, useState } from 'react';
import Service from '../../utils/http';


const UrlShortner = () => {
  const service = new Service();
  const [data, setData] = useState({});
  const [shortUrl, setShortUrl] = useState('');
 
  const handleSubmit = async () => {
    try {
      const response = await service.post(`s`, data);
      setShortUrl(response.shortCode);
      
    } catch (error) {
      console.error('POST api call failed:', error.message);
    }
  };

  useEffect(() => {
    console.log(`Short URL is: ${shortUrl}`);
  }, [shortUrl]);


  return (
    <>      
     {shortUrl && shortUrl.length > 0 ? <p>https://url-shortener-bootcamp.onrender.com/api/s/{shortUrl}</p> : 
    <Stack>
      <TextInput
        label="Original URL"
        withAsterisk
        onChange={(event) => 
            {
                setData({ ...data, originalUrl: event.target.value })
                console.log(data);
            }
        }
        placeholder="Paste original URL"
        value={data.originalUrl}
      />
      <TextInput
        label="Customize your link ( Optional )"
          onChange={(event) => 
            {
                setData({ ...data, customUrl: event.target.value })
                console.log(data);
            }
        }
          
        placeholder="Customize your link"
        value={data.customUrl}
       
      />
      <TextInput
        label="Title ( Optional )"
        onChange={(event) => 
            {
                setData({ ...data, title: event.target.value })
                console.log(data);
            }
        }
        placeholder="Title of your URL"
        value={data.title}
       
      />
      <Button onClick={handleSubmit} mt="md">
        Shorten URL
      </Button>
    </Stack>
}
    </>
  );
};

export default UrlShortner
