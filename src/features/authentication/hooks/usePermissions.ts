import { useMemo, useState } from "react";

import { router } from "expo-router";

import PermissionService from "../services/permission.service";

import {
  REQUIRED_PERMISSIONS,
} from "../constants/permission.constants";

import {
  PermissionItem,
  PermissionType,
} from "../../../permissions/types/permission.types";

export default function usePermissions() {
  const [permissions, setPermissions] =
    useState<PermissionItem[]>(
      REQUIRED_PERMISSIONS
    );

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const grantedCount = useMemo(
    () =>
      permissions.filter(
        (item) => item.granted
      ).length,
    [permissions]
  );

  const totalCount =
    permissions.length;

  const allRequiredGranted =
    permissions
      .filter(
        (item) => item.required
      )
      .every(
        (item) => item.granted
      );

  async function requestPermission(
    permission: PermissionType
  ) {
    try {
      const result =
        await PermissionService.request(
          permission
        );

      setPermissions((prev) =>
        prev.map((item) =>
          item.key === permission
            ? {
                ...item,
                granted:
                  result.granted,
                status:
                  result.status,
              }
            : item
        )
      );
    } catch {
      setError(
        "Unable to request permission."
      );
    }
  }

  async function requestAllPermissions() {
    setLoading(true);

    setError("");

    try {
      for (const permission of permissions) {
        await requestPermission(
          permission.key
        );
      }
    } finally {
      setLoading(false);
    }
  }

  function continueToDashboard() {
    if (!allRequiredGranted) {
      setError(
        "Please allow all required permissions."
      );

      return;
    }

    router.replace("/(auth)/location");
  }

  return {
    permissions,

    loading,

    error,

    grantedCount,

    totalCount,

    allRequiredGranted,

    requestPermission,

    requestAllPermissions,

    continueToDashboard,
  };
}
