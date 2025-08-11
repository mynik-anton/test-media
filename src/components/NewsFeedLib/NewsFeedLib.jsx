import { useEffect, useCallback, useRef, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Spin, Typography } from "antd";
import { fetchPosts, incrementSkip } from "../../store/slices/postsSlice";
import NewsFeedItem from "../NewsFeedItem/NewsFeedItem";
import Container from "../Container/Container";

import { WindowScroller, List, AutoSizer, CellMeasurer, CellMeasurerCache } from "react-virtualized";

const { Title } = Typography;

const NewsFeed = () => {
  const dispatch = useDispatch();
  const { items, skip, hasMore, loading } = useSelector((state) => state.posts);

  const listRef = useRef(null);

  const cache = useMemo(
    () =>
      new CellMeasurerCache({
        fixedWidth: true,
        defaultHeight: 250,
      }),
    []
  );

  useEffect(() => {
    dispatch(fetchPosts({ limit: 10, skip }));
  }, [skip, dispatch]);

  const loadMore = useCallback(() => {
    if (hasMore && !loading) {
      dispatch(incrementSkip());
    }
  }, [hasMore, loading, dispatch]);

  const handleRowsRendered = ({ stopIndex }) => {
    if (stopIndex >= items.length - 1) {
      loadMore();
    }
  };

  const rowRenderer = ({ index, key, parent, style }) => {
    const item = items[index];
    if (!item) return null;

    return (
      <CellMeasurer cache={cache} columnIndex={0} key={key} parent={parent} rowIndex={index}>
        {({ measure }) => (
          <div style={style}>
            <NewsFeedItem item={item} onLoad={measure} />
          </div>
        )}
      </CellMeasurer>
    );
  };

  return (
    <Container>
      <Title style={{ margin: "0 0 40px" }} level={2}>
        Лента новостей с виртуализацией через библиотеку
      </Title>
      <WindowScroller>
        {({ height, isScrolling, scrollTop, onChildScroll }) => (
          <AutoSizer disableHeight>
            {({ width }) => (
              <List
                ref={listRef}
                autoHeight
                height={height}
                width={width}
                rowCount={items.length}
                deferredMeasurementCache={cache}
                rowHeight={cache.rowHeight}
                rowRenderer={rowRenderer}
                isScrolling={isScrolling}
                onScroll={onChildScroll}
                scrollTop={scrollTop}
                onRowsRendered={handleRowsRendered}
                overscanRowCount={5}
              />
            )}
          </AutoSizer>
        )}
      </WindowScroller>

      {loading && (
        <div style={{ textAlign: "center", margin: 20 }}>
          <Spin />
        </div>
      )}

      {!hasMore && <p style={{ textAlign: "center", marginTop: 20 }}>Все новости загружены</p>}
    </Container>
  );
};

export default NewsFeed;
