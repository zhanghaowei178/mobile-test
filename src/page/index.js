import { useEffect, useState } from 'react';
import { getNewBookingList } from '../js/getData';

/**
 * 解决问题二：
 * 创建列表页渲染数据
 * 每次页面出现调用一次请求，并打印列表的值
 */
const NewPage = () => {
    const [bookingList, setBookingList] = useState([]);
    useEffect(() => {
        getNewBookingList().then((data) => {
            if (Array.isArray(data)) {
                console.log(data);
                setBookingList(data)
            } else {
                throw new Error();
            }
        }).catch(() => {
            console.log('接口异常');
        })
    }, [])

    const renderList = () => {
        // react native中，列表可用scrollView或者FlatList代替
        return <div>{
            bookingList.map((item, index) => {
                const { id, originAndDestinationPair, isNew } = item;
                const { destination, origin } = originAndDestinationPair;
                return <div key={index}>
                    <div>
                        <span>{`id: ${id} 目的地${destination.code} 来源${origin.code} 是否新数据：${isNew}`}</span>
                    </div>
                </div>
            })
        }</div>
    }
    // react native中，div可用View代替，span可用Text代替
    return <div>
        {bookingList.length ? renderList() : <span>暂无数据</span>}
    </div>
}

export default NewPage;