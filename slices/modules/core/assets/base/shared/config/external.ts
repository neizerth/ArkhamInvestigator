import { HAVE_AVIF_SUPPORT, getAssetUrl } from "@shared/config";
const name = HAVE_AVIF_SUPPORT ? "avif" : "webp";

export const externalImagesFilename = `${name}.color.zip`;
export const externalImagesUrl = `${getAssetUrl()}/images/${externalImagesFilename}`;

export const externalImagesArchiveDiskPath = "images.zip";

export const externalImagesDiskPath = "images";
