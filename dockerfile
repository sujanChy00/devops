# What is the required to run this app
# since node is required to run npm,react
FROM node:latest

# create a directory to run the app inside of the container
WORKDIR /App

# copy the package.json and package-lock.json file to the container
COPY package*.json ./

# install the dependencies
RUN npm ci

# copy the rest of the files to the container
# copying rest since node_modules is heavy so install first then we have node_modules inside container and the rest
COPY . .

# tells the container to listen on port 5137 as the vite app uses this port by default (run dev server to see), since the host cannot access the internal container port we are exposing it to the outside world
EXPOSE 5137

# run the app on port 5137 and host [IP_ADDRESS] and strictPort so that it does not use any other port
CMD [ "npm", "run", "dev", "--", "--host", "[IP_ADDRESS]", "--strictPort" ]

# how to build and run
# docker build -t my-node-app .
# docker run -p 5137:5137 my-node-app