const template = {
    expiryTime: 0,
    duration: 0,
    segments: [],
}

const createCode = () => {
    let code = '';
    for (let i = 0; i < 3; i++) {
        const randomIndex = Math.floor(Math.random() * 26);
        code += String.fromCharCode(randomIndex + 65);
    }
    return code;
}

// 创建一个随机数据
const createNewData = (id) => {
    const destinationCode = createCode();
    const originCode = createCode();
    return {
        "id": id,
        "originAndDestinationPair":
        {
            "destination":
            {
                "code": destinationCode,
                "displayName": `${destinationCode} displayName`,
                "url": "www.ship.com"
            },
            "destinationCity": destinationCode,
            "origin":
            {
                "code": originCode,
                "displayName": `${originCode} displayName`,
                "url": "www.ship.com"
            },
            "originCity": originCode
        }
    }
}

export const getBookingList = () => {
    const expiryTime = Date.now();
    
}