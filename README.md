# Travista

Browse a travel photo gallery and click a picture to see it with the photographer’s name and a short caption. [Open the gallery](https://travista-one.vercel.app/home.html), scroll past **Featured Destinations** and select any of the nine photos.

![Travel photos in the Explore Gallery grid](docs/gallery.jpg)

## What follows you to the next page?

[The gallery script](js/home.js) requests the [Lorem Picsum image list](https://picsum.photos/v2/list) and uses entries 10 through 18, counting from zero. The photographer and image URL come from the response. The captions come from a local list, so they may not describe the actual location.

Clicking a card stores the URL and author for one day. [The cookie helper](js/CookiesLibrary.js) writes the caption as a session cookie. [The details script](js/details.js) decodes all three values. Try a second picture and reload the first details tab. Both tabs share the latest selection, so a copied details URL can’t identify a specific photo.

## Run locally

From the repository root with Python 3, run

```bash
python -m http.server 8001 --bind 127.0.0.1
```

Open [home.html](http://127.0.0.1:8001/home.html) with cookies enabled. The gallery needs internet access to Picsum. The featured slider uses local images and its own arrow controls.

Sign-up and sign-in are browser-only exercises. Use fictional inputs. You can browse directly without an account, and there is no reservation or payment step.
