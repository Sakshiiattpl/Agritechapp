import {
  getString,
  setString,
} from "@/storage/storage";
import { StorageKeys } from "@/storage/keys";


export async function saveLanguage(
  language:string
){

  await setString(
    StorageKeys.LANGUAGE,
    language
  );

}



export async function getLanguage(){

  const language =
    await getString(
      StorageKeys.LANGUAGE
    );

  return language || "hi";

}