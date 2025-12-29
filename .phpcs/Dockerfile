# build container
# docker build -t wpphpcs .

# run container (from Power Shell if on windows)
# run at root of project
# docker run --name pphpcs -it --rm -v ${PWD}:/data wpphpcs --standard=WordPress /data/{...path to file}.php

ARG PHP_IMG_TAG=7.4-alpine

# hardcoded in place, ${WPCS_TAG} not working right now
ARG WPCS_TAG=2.3.0 

FROM php:${PHP_IMG_TAG} as builder

# Install build dependencies
RUN set -eux \
	&& apk add --no-cache \
		ca-certificates \
		# coreutils add 'sort -V'
		coreutils \
		curl \
		git \
		&& git clone https://github.com/squizlabs/PHP_CodeSniffer \
    && git clone https://github.com/WordPress-Coding-Standards/WordPress-Coding-Standards.git --branch 2.3.0 /usr/bin/wpcs

ARG PCS_VERSION=latest
RUN set -eux \
	&& cd PHP_CodeSniffer \
	&& if [ "${PCS_VERSION}" = "latest" ]; then \
		VERSION="$( git describe --abbrev=0 --tags )"; \
	else \
		VERSION="$( git tag | grep -E "^v?${PCS_VERSION}\.[.0-9]+\$" | sort -V | tail -1 )"; \
	fi \
	&& echo "Version: ${VERSION}" \
	&& curl -sS -L https://github.com/squizlabs/PHP_CodeSniffer/releases/download/${VERSION}/phpcs.phar -o /phpcs.phar \
	&& chmod +x /phpcs.phar \
	&& mv /phpcs.phar /usr/bin/phpcs \
	\
	&& phpcs --version

ARG PHP_IMG_TAG=alpine
FROM php:${PHP_IMG_TAG} as production

COPY --from=builder /usr/bin/phpcs /usr/bin/phpcs
COPY --from=builder /usr/bin/wpcs /usr/bin/wpcs

RUN phpcs --config-set installed_paths /usr/bin/wpcs && phpcs --config-set default_standard WordPress

ENV WORKDIR /data
WORKDIR /data

ENTRYPOINT ["phpcs"]
CMD ["--version"]
