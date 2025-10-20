/**
 * 解决问题一
 * mock booking.json，生成数据，使用15个随机id，最多15条数据
 * 每次生成5条id不同的数据，获取之后把值存入缓存
 * 每次从缓存中取值，如果缓存中的值和新生成的id相同，则用新的数据覆盖
 * 最终效果，每次都会有5条新数据，每次加载都会请求新数据
 * 列表同时最多会有15条数据，5条新数据，10条老数据
 */

// 超时时间
const duration = 60000;

// 获得一个长度为3的随机code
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
        id,
        isNew: true,
        originAndDestinationPair:
        {
            destination:
            {
                code: destinationCode,
                displayName: `${destinationCode} displayName`,
                url: "www.ship.com"
            },
            destinationCity: destinationCode,
            origin:
            {
                code: originCode,
                displayName: `${originCode} displayName`,
                url: "www.ship.com"
            },
            originCity: originCode
        }
    }
}

// 从15个随机id中生成数据
const createBookingList = () => {
    const expiryTime = Date.now();
    const list = [];
    while(list.length < 5) {
        const randomIndex = Math.floor(Math.random() * 15);
        const idList = list.map(item => item.id);
        if (!idList.includes(randomIndex)) {
            list.push(createNewData(randomIndex));   
        }
    }
    return {
        expiryTime,
        duration,
        segments: list
    }
}

const setData = (data) => {
    const oldData = JSON.parse(JSON.stringify(data))
    const list = oldData.segments;
    oldData.segments = list.map(item => {
        item.isNew = false;
        return item;
    })
    window.sessionStorage.setItem('bookingList', JSON.stringify(oldData));
}

// 模拟获取数据的列表
export const getNewBookingList = () => {
    return new Promise((resolve, reject) => {
        const oldData = JSON.parse(window.sessionStorage.getItem('bookingList'));
        const newData = createBookingList();
        try {
            // 超时
            if (!oldData || newData.expiryTime - oldData.expiryTime > newData.duration) {
                setData(newData);
                resolve(newData.segments);
            } else {
                const newList = newData.segments;
                const newIdList = newList.map(item => item.id);
                const oldList = oldData.segments;
                oldList.forEach(item => {
                    // id不相同则存入，相同使用新数据更新
                    if (!newIdList.includes(item.id)) {
                        newList.push(item);
                    }
                })
                newData.segments = newList;
                setData(newData);
                resolve(newList)
            }
        } catch (error) {
            setData(newData);
            resolve(newData.segments);
        }
    })
}