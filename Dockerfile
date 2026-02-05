FROM nginx:alpine

MAINTAINER majid.salehi.ghamsari@fokus.fraunhofer.de

EXPOSE 8080
COPY dist /usr/share/nginx/html/
COPY nginx.vh.default.conf /etc/nginx/conf.d/default.conf

# Accept build argument for base path
ARG VITE_BASE_PATH
ENV VITE_BASE_PATH=$VITE_BASE_PATH

RUN apk add --no-cache dos2unix

# The following steps are needed because of the OpenShift security constraints
# Create some temp folders for later permission granting
RUN mkdir /var/cache/nginx/uwsgi_temp
RUN mkdir /var/cache/nginx/client_temp
RUN mkdir /var/cache/nginx/proxy_temp
RUN mkdir /var/cache/nginx/fastcgi_temp
RUN mkdir /var/cache/nginx/scgi_temp
# support running as arbitrary user which belogs to the root group
RUN chmod g+rwx /var/cache/nginx /var/run /var/log/nginx /var/cache/nginx/client_temp

COPY runtimeconfig.sh /

RUN chmod +x /runtimeconfig.sh
RUN dos2unix /runtimeconfig.sh
RUN chmod a+rw /usr/share/nginx/html/
RUN chmod a+rw /usr/share/nginx/html/assets
RUN chmod a+rw /usr/share/nginx/html/assets/*
RUN chmod a+rw /usr/share/nginx/html/app.*.js

CMD [ "/runtimeconfig.sh" ]
