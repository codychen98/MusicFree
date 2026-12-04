import { useEffect } from "react";

export const checkUpdateAndShowResult = (
    _showToast = false,
    _checkSkip = false,
) => {
    return;
};

export default function (callOnMount = true) {
    useEffect(() => {
        if (callOnMount) {
            checkUpdateAndShowResult(false, true);
        }
    }, []);

    return checkUpdateAndShowResult;
}
