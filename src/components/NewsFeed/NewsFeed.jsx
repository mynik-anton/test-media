import { useEffect, useState, useCallback, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { List, Spin, Typography } from "antd";
import { fetchPosts, incrementSkip } from "../../store/slices/postsSlice";
import NewsFeedItem from "../NewsFeedItem/NewsFeedItem";
import Container from "../Container/Container";

const { Title } = Typography;

const ITEM_HEIGHT = 270;
const BUFFER = 5;

const NewsFeed = () => {
  const dispatch = useDispatch();
  const { items, skip, hasMore, loading } = useSelector((state) => state.posts);

  const [scrollTop, setScrollTop] = useState(window.pageYOffset || 0);
  const [viewportHeight, setViewportHeight] = useState(window.innerHeight);

  const lastFetchedSkip = useRef(null);

  useEffect(() => {
    if (lastFetchedSkip.current === skip) return;

    dispatch(fetchPosts({ limit: 10, skip }));
    lastFetchedSkip.current = skip;
  }, [skip]);

  const onScroll = useCallback(() => {
    setScrollTop(window.pageYOffset || document.documentElement.scrollTop);
  }, []);

  const onResize = useCallback(() => {
    setViewportHeight(window.innerHeight);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [onScroll, onResize]);

  const startIndex = Math.max(0, Math.floor(scrollTop / ITEM_HEIGHT) - BUFFER);
  const endIndex = Math.min(items.length - 1, Math.ceil((scrollTop + viewportHeight) / ITEM_HEIGHT) + BUFFER);

  useEffect(() => {
    if (hasMore && endIndex >= items.length - BUFFER) {
      dispatch(incrementSkip());
    }
  }, [endIndex, items.length, hasMore, loading, dispatch]);

  const paddingTop = startIndex * ITEM_HEIGHT;
  const paddingBottom = (items.length - endIndex - 1) * ITEM_HEIGHT;

  return (
    <>
      <Container>
        <Title style={{ margin: "0 0 40px" }} level={2}>
          Лента новостей с ручной виртуализацией
        </Title>
        <List
          grid={{ column: 1 }}
          dataSource={items.slice(startIndex, endIndex + 1)}
          rowKey={(item) => item.id}
          renderItem={(item) => <NewsFeedItem item={item} />}
          style={{ paddingTop, paddingBottom }}
        />
        {hasMore && (
          <div style={{ textAlign: "center", padding: 20 }}>
            <Spin />
          </div>
        )}
        {!hasMore && items.length > 0 && <p style={{ textAlign: "center", margin: 20 }}>Все новости загружены</p>}
      </Container>
    </>
  );
};

export default NewsFeed;
