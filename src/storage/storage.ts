/**
 * ==========================================================
 * ATTPL AGRITECH
 * Enterprise Storage
 * MMKV + Web Storage Adapter
 * ==========================================================
 */

import { Platform } from "react-native";

let storage: any;


/**
 * ==========================================================
 * Native Storage
 * ==========================================================
 */

if (Platform.OS !== "web") {

  const { MMKV } = require("react-native-mmkv");

  storage = new MMKV({
    id: "attpl-agritech-storage",
  });


}


/**
 * ==========================================================
 * Web Storage
 * ==========================================================
 */

else {

  storage = {

    set(
      key:string,
      value:any
    ){

      if(
        typeof window !== "undefined"
      ){
        localStorage.setItem(
          key,
          String(value)
        );
      }

    },


    getString(
      key:string
    ){

      if(
        typeof window !== "undefined"
      ){
        return localStorage.getItem(key);
      }

      return null;

    },


    getBoolean(
      key:string
    ){

      const value =
        this.getString(key);

      return value === "true";

    },


    getNumber(
      key:string
    ){

      const value =
        this.getString(key);

      return value
        ? Number(value)
        : undefined;

    },


    delete(
      key:string
    ){

      if(
        typeof window !== "undefined"
      ){
        localStorage.removeItem(key);
      }

    },


    clearAll(){

      if(
        typeof window !== "undefined"
      ){
        localStorage.clear();
      }

    }

  };

}


export { storage };

export default storage;



/* ---------------------------------------------------------- */
/* String */
/* ---------------------------------------------------------- */


export const setString = (
  key:string,
  value:string
)=>{

  storage.set(
    key,
    value
  );

};



export const getString = (
  key:string
):string=>{

  return (
    storage.getString(key)
    ?? ""
  );

};



/* ---------------------------------------------------------- */
/* Boolean */
/* ---------------------------------------------------------- */


export const setBoolean = (
  key:string,
  value:boolean
)=>{

  storage.set(
    key,
    value
  );

};



export const getBoolean = (
  key:string
):boolean=>{

  return (
    storage.getBoolean(key)
    ?? false
  );

};



/* ---------------------------------------------------------- */
/* Number */
/* ---------------------------------------------------------- */


export const setNumber = (
  key:string,
  value:number
)=>{

  storage.set(
    key,
    value
  );

};



export const getNumber = (
  key:string
):number=>{

  return (
    storage.getNumber(key)
    ?? 0
  );

};



/* ---------------------------------------------------------- */
/* Object */
/* ---------------------------------------------------------- */


export const setObject = <T>(
  key:string,
  value:T
)=>{

  storage.set(
    key,
    JSON.stringify(value)
  );

};



export const getObject = <T>(
  key:string
):T|null=>{


  const value =
    storage.getString(key);


  if(!value)
    return null;


  try{

    return JSON.parse(value) as T;

  }

  catch{

    return null;

  }

};



/* ---------------------------------------------------------- */
/* Delete */
/* ---------------------------------------------------------- */


export const removeItem = (
  key:string
)=>{

  storage.delete(key);

};



/* ---------------------------------------------------------- */
/* Clear */
/* ---------------------------------------------------------- */


export const clearStorage = ()=>{

  storage.clearAll();

};



/* ---------------------------------------------------------- */
/* Keys */
/* ---------------------------------------------------------- */


export const StorageKeys = {


  TOKEN:
  "TOKEN",


  REFRESH_TOKEN:
  "REFRESH_TOKEN",


  USER:
  "USER",


  LANGUAGE:
  "LANGUAGE",


  THEME:
  "THEME",


  ONBOARDING:
  "ONBOARDING",


  LOCATION:
  "LOCATION",


  SETTINGS:
  "SETTINGS",


  CART:
  "CART",


  AI_CHAT:
  "AI_CHAT",


  SEARCH_HISTORY:
  "SEARCH_HISTORY",


  FARM_PROFILE:
  "FARM_PROFILE",


  WEATHER:
  "WEATHER",


  MARKETPLACE_FILTER:
  "MARKETPLACE_FILTER",


} as const;