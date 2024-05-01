# Shoppable Image

### A WordPress Plugin that extends WooComerce Products

## Local Development

#### Dependencies:

-   NodeJS
-   Docker

#### Setup:

From the project root, using a terminal, run:

```
$ docker-compose up
```

Build/Watch Gutenberg plugin, run from /shoppable-image/trunk/

```
$ npm start
```

From the plugin folder. /shoppable-image/trunk, the same folder with the package.json file.

On initial run or if cleared out containers

```
$ docker-compose run --rm wpcli plugin install woocommerce
$ docker-compose run --rm wpcli theme install storefront
```

Note: If wpcli errors out, try running the command a second or third time or restarting containers.

### Build plugin zip:

From /trunk...

```
$ yarn version pre
$ yarn run build
$ yarn run plugin-zip
```

To open folder with plugin...

```
$ open .
```

### Commit

$ git add .
$ git commit -m "note"
$ git push origin {branch name}