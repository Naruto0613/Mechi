import {
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
  runTransaction,
  setDoc,
} from "firebase/firestore";
import { db, handleFirestoreError } from "./firebase";
import { OperationType } from "../types";

export const GIFT_CARD_DURATION_DAYS = 30;

/**
 * SHA-256 hashes of the 50 pre-issued single-use 1-month Premium gift cards.
 * Plaintext codes are intentionally never embedded in client source code.
 */
export const PREISSUED_GIFT_CARD_HASHES: Record<string, number> = {
  "1a8c0a1650201d3790f23b884bdf6e53a67384f8c56a4b636cdb5b4b03c19f61": 1,
  ff27a90e9daf7a9ecd54283b9b30bac2849dd71bb69d837c67f6e5210bca5352: 2,
  b41b9ca9aa5555c2d50d87451b01f2c50a6fe999b6aef583c965010015cdeac7: 3,
  ce4325abd2ddafaaf95c64b9998862d0760248eb21d26b52ce00e37aef56f439: 4,
  efb5afdd053c75d510a31de6264947f8d75922496ebf6ddde95346b8c0420f50: 5,
  "07a5f92146a47c429cf3c1259ae92a9fc8c0b77a73a5ae13bfc49a2a75493535": 6,
  "56ce317b69868dcc35003e69e04edc9aaa5d20d0071aac2bff23970012770479": 7,
  "9d92b0ab6f475cdb4b984c8275d92aa307a16c47bbab00c638cd737d074d791d": 8,
  "81c343758f3e2bd36b7baf33848403b77265b7f0e6a377c94cc0ab51f723a71b": 9,
  "8d9ef7e7bb75c95e3dedcc9be4e9ad6a73d19afd57eb46cedec9e332fbe901ef": 10,
  "67426c9e6b4388061a39cfabf18ab914c82fb11102daddbfa33376f8aa1b2d72": 11,
  "13e3a9965d0c13afd71e49a217802d7ff15239e2ecb18fd3e5a6d006a7f202f4": 12,
  ec1bd82a43b2d9ca5a45b5d84efb1763eb52cfb445b1c1803c2c51f10a3dfb8d: 13,
  "53ca64ea8104afd6d95338e936e155fe3246466d4574e21e1423cb52e2b6cf65": 14,
  "049638f8140b85d25079860749ba1a366d632d97f259a76c7bdf5620dd599088": 15,
  "724a4a9ff32ca9694af2ef8b918efb0a65437c1f5222d6c243cb4432fa05c678": 16,
  "3cd929553824b9df406d91c75364bca3c8d4f74e5602afea029fd6cdd7847d61": 17,
  c77946953f403c6456c24edf8efe37b3717667e718600d7e4d08b73a45a7c5eb: 18,
  "53e202a5b6881183957eaf49587890dd6c0436fde723daaabe0cbf0332519206": 19,
  "8f207b8e0b1cc08fa13089cabb21602310583aed0aae25495f14424913774846": 20,
  "7145d8f63e6f553730ec7f7f16e53997ed1fb8d8de9bbfc3a3282aa9b2fceeb4": 21,
  "606f2c76f7f450884f75e07878560d479e41bde875e41033989b9c6824dd9040": 22,
  "6f2742b5e915ed657933c0551a416d882fb0e186ce3b6c0a8f93d5659fde6898": 23,
  "0d7c00c0d99d82a48c563f2eb9abc2f58a19d4c3e13e4693ceb1436003fd785c": 24,
  "823e703acd869d01feb0e4fa0f047649f1cdefcf450b4964f904469dd1bf6e84": 25,
  "5db6a1fdaa8c7bd63f471c4b693a811ddc148095c50e2468313fa4ca1a27e6f7": 26,
  "4158deb497f97a1187bc3d56a7db0e64d5a0db4cb23e867bcdd4b5bfe7e15b7f": 27,
  af910ba4c9173ddb5f1525e7a5cb3d795576e8a99e847185f95f2243dd294680: 28,
  "40d8e95d22fb13bdd0ee0656c494db29cde7220093206e9e6d07869ae6db6186": 29,
  "2cba1d86b85d3f03ded5a6525b01b136f747e411c52188844141f3b06a33e218": 30,
  a48bdc78d79cb0909c7cf350885a9df39609f862d689ba694863fbac419d48ec: 31,
  "5b83c6e1323fedd8e57978e7ae8a053894cd9763d164f5f86a5be94d597fa68b": 32,
  "933289971550062bf1f4371f9fb9120e89202e9c842bd92706338c20685aee8c": 33,
  "90666bece5f6ecd38a8164afce99ed84f62ce5edd6f566b5f791dd8194859bb9": 34,
  "1e9d5a3ec660aaabafc5f912c3c41e74640ba9c33b892aa7c4d26964bfbc141b": 35,
  "27617a554703fffb2ea9f6fc2c0c6af3de5b31f10237e0efc615d9c69e04af69": 36,
  "2cb6187fbdc7fae187ef0c3439d5166be7f88973fd0e247169b3b5003766a99c": 37,
  fd94ab7fc42fd4892336db99684cd515991ccb4cdb23ea7d19f7ba5146961da1: 38,
  "5e8c33447e9a8b9bd2b67410ecad34228d1c2a96113fd6e096b800d464bf3ca6": 39,
  e9f8946fbe5818ea8018a74ffe76365c9676ad70dca6ad5bee6c713ea7c20aac: 40,
  a949b91e4cf649ad1ef293d57cc99f5058ebf93ec32841c25a2c7c1b30a91619: 41,
  "06a8a90c5b9e4f792c60d1b6077dfb3a32961b103e1ba43e0a6c1a81859f42bb": 42,
  cab2bf4df397d65969e9290b70a3116e1da316c7ebc17c94fee88b10b1570b26: 43,
  "74f84be2eaacb0346d63b46f27f0b6574481bf1f7f714bc37b62d077ef3969a1": 44,
  ff78439bf2b1c3a60cc22ecfb72310055dfe728e0de14d633ac00754f4c73ada: 45,
  bb8be3ffe6484bff0d525265cffcb6f5781e7c4edcd8bfd244357745775b803b: 46,
  "8daf2d8b489bf51eb7e09d7935560007da73f9a67ddc9a4951f6478f92192a1b": 47,
  c83b2110fe651e25916961f37e83293f93b71dbeb556701be7105c09cf76cb62: 48,
  "0a695da964bdce1320a5cd0f26bca8251facc3d14b564aab47ea2f2824f62687": 49,
  b6a6edf17b9e9f1f422045849fa6165ad6ba0e15922ed53fa619f6a66c06cac9: 50,
};

export interface GiftCardRecord {
  codeHash: string;
  cardNumber?: number;
  durationDays: number;
  used: boolean;
  usedBy?: string;
  usedByEmail?: string;
  usedAt?: string;
  createdAt?: string;
}

export function normalizeGiftCardCode(raw: string): string {
  const cleaned = raw
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "");
  if (cleaned.length === 13 && cleaned.startsWith("MECHI")) {
    return `${cleaned.slice(0, 5)}-${cleaned.slice(5, 9)}-${cleaned.slice(9, 13)}`;
  }
  return raw.trim().toUpperCase().replace(/\s+/g, "");
}

export async function hashGiftCardCode(
  normalizedCode: string,
): Promise<string> {
  const bytes = new TextEncoder().encode(normalizedCode);
  const digest = await window.crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function redeemGiftCard(
  uid: string,
  email: string,
  rawCode: string,
): Promise<{ expiresAt: string; cardNumber?: number }> {
  if (!uid) {
    throw new Error("Эхлээд системд нэвтэрнэ үү.");
  }

  const normalized = normalizeGiftCardCode(rawCode);
  if (!/^MECHI-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(normalized)) {
    throw new Error("Кодын загвар буруу байна. Жишээ: MECHI-XXXX-XXXX");
  }

  const codeHash = await hashGiftCardCode(normalized);
  const preIssuedNumber = PREISSUED_GIFT_CARD_HASHES[codeHash];
  const cardRef = doc(db, "giftCards", codeHash);
  const userRef = doc(db, "users", uid);

  try {
    const result = await runTransaction(db, async (tx) => {
      const cardSnap = await tx.get(cardRef);
      const userSnap = await tx.get(userRef);

      let cardNumber: number | undefined = preIssuedNumber;

      if (cardSnap.exists()) {
        const data = cardSnap.data();
        if (data.used) {
          throw new Error("Энэ бэлгийн карт аль хэдийн ашиглагдсан байна.");
        }
        if (typeof data.cardNumber === "number") {
          cardNumber = data.cardNumber;
        }
      } else if (!preIssuedNumber) {
        throw new Error(
          "Бэлгийн картын код буруу байна. Шалгаад дахин оруулна уу.",
        );
      }

      const now = Date.now();
      let baseTime = now;

      if (userSnap.exists()) {
        const uData = userSnap.data();
        const rawExpiry = uData.expiryDate || uData.paidUntil;
        const parsedExpiry = rawExpiry ? Date.parse(rawExpiry) : NaN;
        const currentlyPaid = uData.isActive === true || uData.isPaid === true;
        if (
          currentlyPaid &&
          !uData.isTrial &&
          !isNaN(parsedExpiry) &&
          parsedExpiry > now
        ) {
          baseTime = parsedExpiry;
        }
      }

      const newExpiry = new Date(
        baseTime + GIFT_CARD_DURATION_DAYS * 24 * 60 * 60 * 1000,
      );
      const newExpiryIso = newExpiry.toISOString();
      const nowIso = new Date(now).toISOString();

      if (cardSnap.exists()) {
        tx.update(cardRef, {
          used: true,
          usedBy: uid,
          usedByEmail: email || "",
          usedAt: nowIso,
        });
      } else {
        const payload: Record<string, any> = {
          codeHash,
          durationDays: GIFT_CARD_DURATION_DAYS,
          used: true,
          usedBy: uid,
          usedByEmail: email || "",
          usedAt: nowIso,
          createdAt: nowIso,
        };
        if (cardNumber !== undefined) {
          payload.cardNumber = cardNumber;
        }
        tx.set(cardRef, payload);
      }

      tx.set(
        userRef,
        {
          uid,
          isPaid: true,
          isActive: true,
          paidUntil: newExpiryIso,
          expiryDate: newExpiryIso,
          isTrial: false,
          paymentPending: false,
        },
        { merge: true },
      );

      return { expiresAt: newExpiryIso, cardNumber };
    });

    try {
      const cached = localStorage.getItem(`cached_profile_${uid}`);
      if (cached) {
        const parsed = JSON.parse(cached);
        parsed.isPaid = true;
        parsed.isActive = true;
        parsed.paidUntil = result.expiresAt;
        parsed.expiryDate = result.expiresAt;
        parsed.isTrial = false;
        parsed.paymentPending = false;
        localStorage.setItem(`cached_profile_${uid}`, JSON.stringify(parsed));
      }
    } catch {
      // Ignore cache write errors
    }

    return result;
  } catch (err: any) {
    if (
      err?.message?.includes("ашиглагдсан") ||
      err?.message?.includes("буруу байна") ||
      err?.message?.includes("загвар") ||
      err?.message?.includes("нэвтэрнэ")
    ) {
      throw err;
    }
    if (
      err?.code === "permission-denied" ||
      err?.message?.includes("permission")
    ) {
      handleFirestoreError(err, OperationType.WRITE, `giftCards/${codeHash}`);
    }
    throw err;
  }
}

export async function createAdminGiftCard(
  adminUid: string,
): Promise<{ code: string; codeHash: string }> {
  const alphabet = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  const genSeg = (len: number) => {
    const arr = new Uint8Array(len);
    window.crypto.getRandomValues(arr);
    return Array.from(arr, (n) => alphabet[n % alphabet.length]).join("");
  };
  const code = `MECHI-${genSeg(4)}-${genSeg(4)}`;
  const codeHash = await hashGiftCardCode(code);
  const nowIso = new Date().toISOString();

  try {
    await setDoc(doc(db, "giftCards", codeHash), {
      codeHash,
      durationDays: GIFT_CARD_DURATION_DAYS,
      used: false,
      createdAt: nowIso,
      createdBy: adminUid,
    });
    return { code, codeHash };
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `giftCards/${codeHash}`);
  }
}

export function subscribeToGiftCards(
  onData: (cards: GiftCardRecord[]) => void,
  onError: (err: any) => void,
) {
  const q = query(collection(db, "giftCards"), orderBy("usedAt", "desc"));
  return onSnapshot(
    q,
    (snapshot) => {
      const list: GiftCardRecord[] = [];
      snapshot.forEach((docSnap) => {
        list.push(docSnap.data() as GiftCardRecord);
      });
      onData(list);
    },
    (err) => {
      console.warn(
        "subscribeToGiftCards query failed, trying unordered fallback:",
        err,
      );
      const qFallback = query(collection(db, "giftCards"));
      return onSnapshot(
        qFallback,
        (snapshot) => {
          const list: GiftCardRecord[] = [];
          snapshot.forEach((docSnap) => {
            list.push(docSnap.data() as GiftCardRecord);
          });
          onData(list);
        },
        onError,
      );
    },
  );
}
