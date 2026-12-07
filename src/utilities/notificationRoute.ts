
/* ============================================================
   GEOPARC — ROUTES DES NOTIFICATIONS
   TYPES 1 À 72
   ============================================================ */

export interface NotificationRouteData {
  id_notification?: number | string | null;
  id_type?: number | string | null;
  id_item?: number | string | null;
  id_alarme?: number | string | null;
  id_alarm?: number | string | null;
  type?: number | string | null;
}

const toPositiveId = (value: unknown): number => {
  if (
    value === null ||
    value === undefined ||
    String(value).trim() === ""
  ) {
    return 0;
  }

  const number = Number(value);

  return Number.isSafeInteger(number) && number > 0
    ? number
    : 0;
};

export const getNotificationRoute = (
  notification: NotificationRouteData
): string => {
  const type = toPositiveId(
    notification.id_type ?? notification.type
  );

  const itemId = toPositiveId(
    notification.id_item
  );

  const alarmId = toPositiveId(
    notification.id_alarme ?? notification.id_alarm
  );

  /* ============================================================
     TYPES 1 À 8 — ÉCHÉANCES
     ============================================================ */

  if (type >= 1 && type <= 8) {
    if (alarmId > 0) {
      return `/deadline/${alarmId}/${type}`;
    }

    // CORRECTION :
    // Sans identifiant d'alarme, ouvrir la liste
    // générale des échéances.
    return "/deadline";
  }

  /* ============================================================
     TYPE 9 — SINISTRE VÉHICULE
     ============================================================ */

  if (type === 9) {
    return "/vehicle-sinister";
  }

  /* ============================================================
     TYPES 10 À 14 — HSE
     ============================================================ */

  if (type === 10) {
    return "/hse-dashboard";
  }

  if (type === 11) {
    return "/violation";
  }

  if (type === 12) {
    return "/warnings";
  }

  if (type === 13) {
    return "/vehicles-checks";
  }

  if (type === 14) {
    return "/hse-dashboard";
  }

  /* ============================================================
     TYPES 15 À 21 — MAINTENANCE
     ============================================================ */

  if (type === 15 || type === 17) {
    return "/servicing";
  }

  if (type === 16 || type === 21) {
    return "/garage";
  }

  if (type === 18) {
    return "/planning-interviews";
  }

  if (type === 19) {
    return "/pneu";
  }

  if (type === 20) {
    return "/piece";
  }

  /* ============================================================
     TYPES 22 À 26 — MISSIONS
     ============================================================ */

  if (type >= 22 && type <= 26) {
    if (itemId > 0) {
      return `/mission-order-manage/edit/${itemId}`;
    }

    return "/mission-order";
  }

  /* ============================================================
     TYPES 27 À 31 — REPORTING
     ============================================================ */

  if (type >= 27 && type <= 31) {
    if (itemId > 0) {
      return `/mission-report-manage/edit/${itemId}`;
    }

    return "/mission-report";
  }

  /* ============================================================
     TYPES 32 À 36 — DOCUMENTS
     Module spécialisé non confirmé dans App.tsx
     ============================================================ */

  if (type >= 32 && type <= 36) {
    return "/notifications";
  }

  /* ============================================================
     TYPES 37 À 40 — CONDUCTEURS
     ============================================================ */

  if (type >= 37 && type <= 40) {
    if (itemId > 0) {
      return `/driver/edit/${itemId}`;
    }

    return "/drivers";
  }

  /* ============================================================
     TYPES 41 À 45 — VÉHICULES
     ============================================================ */

  if (type >= 41 && type <= 45) {
    if (itemId > 0) {
      return `/vehicle/edit/${itemId}`;
    }

    return "/vehicles";
  }

  /* ============================================================
     TYPES 46 À 47 — PARC
     ============================================================ */

  if (type >= 46 && type <= 47) {
    return "/parks";
  }

  /* ============================================================
     TYPES 48 À 50 — CARBURANT
     ============================================================ */

  if (type >= 48 && type <= 50) {
    return "/fuel_management";
  }

  /* ============================================================
     TYPES 51 À 54 — STOCK
     ============================================================ */

  if (type >= 51 && type <= 54) {
    return "/piece_stock";
  }

  /* ============================================================
     TYPES 55 À 59 — ACHATS
     ============================================================ */

  if (type >= 55 && type <= 57) {
    return "/Demandes_pieces";
  }

  if (type === 58) {
    return "/bon-reception";
  }

  if (type === 59) {
    return "/Avoir";
  }

  /* ============================================================
     TYPES 60 À 61 — CONTRATS
     ============================================================ */

  if (type >= 60 && type <= 61) {
    return "/contrat";
  }

  /* ============================================================
     TYPES 62 À 63 — ADMINISTRATIF
     ============================================================ */

  if (type >= 62 && type <= 63) {
    return "/administratif";
  }

  /* ============================================================
     TYPES 64 À 65 — UTILISATEURS
     Destination spécialisée non confirmée
     ============================================================ */

  if (type >= 64 && type <= 65) {
    return "/notifications";
  }

  /* ============================================================
     TYPES 66 À 67 — SÉCURITÉ
     Destination spécialisée non confirmée
     ============================================================ */

  if (type >= 66 && type <= 67) {
    return "/notifications";
  }

  /* ============================================================
     TYPES 68 À 72 — SYSTÈME
     ============================================================ */

  if (type >= 68 && type <= 72) {
    return "/notifications";
  }

  /* ============================================================
     ROUTE PAR DÉFAUT
     ============================================================ */

  return "/notifications";
};

export default getNotificationRoute;
