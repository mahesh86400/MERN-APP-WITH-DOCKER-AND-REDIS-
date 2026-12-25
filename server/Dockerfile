FROM node:22-alpine

#set working directory 
WORKDIR /app

# copy .json files
COPY package*.json ./
RUN npm install 


#copy rest of the code
COPY . . 

EXPOSE 8080

# start the backend application
CMD ["npm", "run", "dev"]

# or you can do this as well 
# CMD [ "nodemon","app.js" ]