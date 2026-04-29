async function copyToClipboard(text) {
    try {
        await navigator.clipboard.writeText(text);
    } catch (err) {
        console.error("Failed to copy text:", err);
    }
}

function getText(root, selectors) {
    for (const selector of selectors) {
        const node = root.querySelector(selector);
        if (node?.innerText) {
            return node.innerText.trim();
        }
    }

    return "";
}

const targetNode = document.body;
const config = { attributes: false, childList: true, subtree: true };

const callback = function () {
    const existButton = document.getElementById("copy_title");
    if (existButton) return;

    const bar = document.querySelector(".action-bar__KDh___detail");
    if (!bar) return;

    const button = document.createElement("button");
    button.innerText = "\u590d\u5236\u6807\u9898";
    button.className = "btn__OARG__detail subtle-text-button__uvUi__detail";
    button.id = "copy_title";
    button.onclick = function () {
        const detailLayout = document.querySelector("#detail-layout");
        if (!detailLayout) {
            console.error("Detail layout not found");
            return;
        }

        const id = getText(detailLayout, ["span[data-clipboard-text]"]);
        const title = getText(detailLayout, [
            "div[data-division='title'] > div > div > div",
            "div[data-division='title']",
            "h1",
        ]);
        const type = getText(detailLayout, [
            "span.field-config-name",
            "span[class='field-config-name']",
        ]);

        let iterText = "\u3010\u672a\u6392\u671f\u3011";
        const objectFields = detailLayout.querySelectorAll('div[data-role="object-field"]');
        for (const objectField of objectFields) {
            const targetSpan = objectField.querySelector(".line-overflow__Ys0___detail");
            if (targetSpan?.textContent.trim() === "\u8fed\u4ee3") {
                const sprintName = getText(objectField, [
                    'div[class="sprint-name"]',
                    ".sprint-name",
                ]);
                if (sprintName) {
                    iterText = `\u3010${sprintName}\u3011`;
                }
                break;
            }
        }

        const prefix = type === "\u9700\u6c42"
            ? "\u3010\u9700\u6c42\u3011"
            : "\u3010\u4fee\u590d\u3011";
        const txt = `${prefix}${id}${iterText}${title}`;
        console.log(txt);
        copyToClipboard(txt);
    };

    const barFirstChild = bar.childNodes[0];
    bar.insertBefore(button, barFirstChild);
};

const observer = new MutationObserver(callback);
observer.observe(targetNode, config);
