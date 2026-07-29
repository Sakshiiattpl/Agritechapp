import { useState } from "react";

import DiseaseScanService from "../services/diseaseScan.service";

export default function useDiseaseScan() {
  const [image, setImage] = useState<string>();

  const [loading, setLoading] = useState(false);

  const [result, setResult] = useState<any>(null);

  const pickImage = async () => {
    // TODO
    // Expo Image Picker
  };

  const captureImage = async () => {
    // TODO
    // Expo Camera
  };

  const analyze = async () => {
    if (!image) return;

    try {
      setLoading(true);

      const response =
        await DiseaseScanService.scanDisease(image);

      setResult(response);
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setImage(undefined);
    setResult(null);
  };

  return {
    image,

    result,

    loading,

    pickImage,

    captureImage,

    analyze,

    reset,

    setImage,
  };
}