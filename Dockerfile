# Gunakan official Nginx image yang ringan
FROM nginx:1.29.3-alpine

# Hapus default config
RUN rm /etc/nginx/conf.d/default.conf

# Salin konfigurasi Nginx
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Salin file static ke direktori root Nginx
COPY public/ /usr/share/nginx/html/

# Expose port HTTP
EXPOSE 80

# Command default untuk menjalankan Nginx di foreground
CMD ["nginx", "-g", "daemon off;"]
