import Skeleton from "../Skeleton";

const HotCollectionsSkeleton = () => {
  return (
    <div className="skeleton_layout">
      {new Array(4).fill(0).map((_, index) => (
        <div className="col-lg-3 col-md-6 col-sm-6 col-xs-12" key={index}>
          <div className="nft_coll">
            <div className="nft_wrap">
              <div className="lazy img-fluid">
                <Skeleton width={350} height={180} borderRadius={6} />
              </div>
            </div>
            <div className="nft_coll_pp">
              <div className="lazy pp-coll ">
                <Skeleton width={60} height={60} borderRadius={50} />
              </div>
            </div>
            <div className="nft_coll_info flex_column">
              <Skeleton width={100} height={15} borderRadius={2} />
              <Skeleton width={30} height={12} borderRadius={2} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default HotCollectionsSkeleton;
