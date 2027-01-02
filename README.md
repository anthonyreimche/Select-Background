# Select Background

A Safelight extension that adds a one-click mask component to Masking: everything but the photo's main subject, found for you with crisp edges, and ready to adjust like any other mask. Darken or blur a busy background, say, without touching the person in front of it.

The subject is found on your computer, by a model that runs on your graphics card. Your photos are never uploaded.

## How to use it

1. In Develop, open **Masking**, choose **+ Create Mask** (or **+ Add Component** on a mask you have) and pick **Select Background**. The component is made at once and starts looking.
2. The first time, choose **Download model**. The model is about 115 MB, downloaded once and kept. **Select Subject** uses the same file, so whichever of the two you use first downloads it for both.
3. The selection appears after a few seconds. If the photo has no clear subject, the component says so and covers the whole photo.
4. Fine-tune it:
   - **Edge** grows (right) or shrinks (left) the selection's outline: to the right the background reaches further into the subject's edge.
   - **Feather** softens its edge.

![Select Background takes everything but an ostrich in front of a fence, and the mask's Exposure darkens only what is behind the bird.](media/clip-fence.webp)

Add, subtract and intersect it with Masking's other components as usual: the background with a brush taking back a hand it caught, say.

## Things to know

- Needs Safelight 3.2.11 or later, which runs the model and draws the selection.
- The subject is found once per photo and kept with the photo. Switching to **Select Subject**, reopening the photo or exporting it never looks again, and the photo draws the same on a computer without the model.
- A selection follows the photo, not its edit: changing the exposure or the white balance never makes it look again. Replacing the file or rotating the photo does.
- The model needs a graphics card Safelight can use. On a computer without one, the component says so and stays empty, unless the photo was already looked at elsewhere.
- The background is whatever isn't the one thing the photo is about. On a busy scene with no clear subject it may take in more or less than you expect.
- A photo holds at most four components from extensions such as this one and Fuzzy Select.

## Languages

From 1.1.0, on Safelight 3.2.11 or newer, the component's name in Masking follows Safelight's language: English, French, German, Simplified Chinese and Traditional Chinese. The translations are in `locales/`, keyed by the English text.

## The model

The model is checked against its SHA-256 when it is downloaded and every time it is read, and kept in Safelight's own data folder. It is removed when the last extension that uses it is uninstalled. See `THIRD-PARTY-NOTICES.md`.

## Credits and licence

The subject model is BiRefNet-lite, from BiRefNet by Peng Zheng and colleagues (https://github.com/ZhengPeng7/BiRefNet), licensed under the MIT licence, in the half-float ONNX export the onnx-community publishes on Hugging Face. Safelight runs the model and gives the component its Edge and Feather.

GPL-3.0-or-later. See `LICENSE`.
