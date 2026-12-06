# Imagen base: servidor web ligero
FROM nginx:alpine

# Copia los archivos del proyecto a la carpeta pública de nginx
COPY index.html /usr/share/nginx/html/
COPY css/ /usr/share/nginx/html/css/
COPY js/ /usr/share/nginx/html/js/

# Puerto en el que escucha nginx
EXPOSE 80
