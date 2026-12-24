interface BCTSettings {
    version: number;
    showChangelog: boolean;
    bctIconOnlyShowOnHover: boolean;
    allIconOnlyShowOnHover: boolean;

    ItemPerm: string[];

    splitOrgasmArousal: boolean;
    arousalAffectsOrgasmProgress: boolean;
    arousalAffectsErection: boolean;
    arousalProgressMultiplier: number;
    orgasmProgressMultiplier: number;
    arousalDecayMultiplier: number;
    automaticErectionThreshold: number;
    orgasmDecayMultiplier: number;
    arousalbarLocation: "Bottom" | "Right";

    tailWaggingEnable: boolean;
    tailWaggingTailOneName: string;
    tailWaggingTailOneColor: ItemColor;
    tailWaggingTailTwoName: string;
    tailWaggingTailTwoColor: ItemColor;
    tailWaggingCount: number;
    tailWaggingDelay: number;

    bestFriendsEnabled: boolean;
    bestFriendsRoomShare: boolean;
    bestFriendsList: number[];
    miscShareRoomList: number[];

    friendlistSlotsEnabled: boolean;

    hsToBFLockconvert: boolean;
}

interface BCTSharedSettings {
    splitOrgasmArousal: never;
    arousalProgressMultiplier: never;
    arousalDecayMultiplier: never;
    orgasmProgressMultiplier: never;
    orgasmDecayMultiplier: never;
    arousalAffectsOrgasmProgress: never;
    bestFriendsEnabled: never;
}

interface BCTConfiguration {
    version: string;
    bctSettings: BCTSettings;
	bctSharedSettings: BCTSharedSettings;
	splitOrgasmArousal: {
        arousalProgress: number;
        arousalZoom: boolean;
        ProgressTimer: number;
        vibrationLevel: number;
        changeTime: number;
    };
}

interface PlayerCharacter {
    BCT: BCTConfiguration;
}

interface Character {
    BCT: BCTConfiguration;
    BCEArousal: boolean;
    BCEArousalProgress: number;
}

interface ItemProperties {
    RemovalTime?: number;
    Name?: string;
    MaxTime?: number;
}

/** A BCTweaks lock definition. `MaxTime` and `RemovalTime` are copied onto the worn item; they are not `MaxTimer` or `RemoveTime`. */
interface BCTweaksDefinitionItem extends AssetDefinition.Item {
    MaxTime?: number;
    RemovalTime?: number;
}

declare function ChatRoomCanAddAsBF(): boolean;
declare function ChatRoomCanRemoveAsBF(): boolean;

interface BCTSettingsPage {
    load: () => void;
    run?: () => void;
    click?: () => void;
    exit: () => void;
}

interface BCT_API {
    HintForeColor: string;
    HintBackColor: string;
    HintBorderColor: string;
    ActivityChatRoomBCTArousalSync(Character: C): void;
    ActivitySetBCTArousal(Character: C, Progress: number): void;
    getOrgasmProgressMultiplier(Character: C): number;
    tailWag(): void;
};

interface Window {
    BCT_API: BCT_API;
}
