// Web (non-Telegram) build: a stand-in for window.Telegram.WebApp so the
// mini app runs in a regular browser. All user data here is fictional.
const DEMO_USER = {id: 1000000001, first_name: "Demo"};

const tg = window.Telegram?.WebApp ?? {
    ready: () => {},
    expand: () => {},
    close: () => {},
    initDataUnsafe: {user: DEMO_USER},
    MainButton: {isVisible: false, show: () => {}, hide: () => {}},
};

export function useTelegram() {
    const onClose = () => {
        tg.close();
    };

    const onToggleButton = () => {
        if (tg.MainButton.isVisible) {
            tg.MainButton.hide();
        } else {
            tg.MainButton.show();
        }
    };

    return {
        onClose,
        onToggleButton,
        tg,
        user: tg.initDataUnsafe?.user,
    };
}
