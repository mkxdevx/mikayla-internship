import React from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";
import "keen-slider/keen-slider.min.css";
import { useKeenSlider } from "keen-slider/react";
import Skeleton from "../UI/Skeleton";
import HotCollectionsSkeleton from "../UI/HotCollections/Skeleton";

const HotCollections = () => {
  const [nftData, setNftData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSliderReady, setIsSliderReady] = useState(false);
  const [sliderRef, instanceRef] = useKeenSlider({
    loop: true,
    slides: {
      perView: 4,
    },
    breakpoints: {
      "(max-width: 1110px)": {
        slides: {
          perView: 3,
        },
      },
      "(max-width: 980px)": {
        slides: {
          perView: 2,
        },
      },
      "(max-width: 575px)": {
        slides: {
          perView: 1,
        },
      },
    },
    created: () => setIsSliderReady(true),
  });

  useEffect(() => {
    setIsLoading(true);
    const fetchCollections = async () => {
      try {
        const response = await axios.get(
          `https://us-central1-nft-cloud-functions.cloudfunctions.net/hotCollections`,
        );
        setNftData(response.data);
      } catch (error) {
        console.error("Could not load collections:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchCollections();
  }, []);

  useEffect(() => {
    if (isSliderReady && nftData.length > 0) {
      instanceRef.current?.update();
    }
  }, [nftData, isSliderReady, instanceRef]);

  return (
    <section id="section-collections" className="no-bottom">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="text-center">
              <h2>Hot Collections</h2>
              <div className="small-border bg-color-2"></div>
            </div>
          </div>
          <div className="slider-wrapper">
            <button
              onClick={() => instanceRef.current?.prev()}
              className="carousel-btn carousel-btn-left"
              disabled={!isSliderReady || isLoading}
            >
              {"<"}
            </button>
            <button
              onClick={() => {
                instanceRef.current?.next();
              }}
              className="carousel-btn carousel-btn-right"
              disabled={!isSliderReady || isLoading}
            >
              {">"}
            </button>
            {isLoading ? (
                <HotCollectionsSkeleton />
            ) : (
              <div ref={sliderRef} className="keen-slider">
                {nftData.map((collection) => (
                  <div
                    className="col-lg-3 col-md-6 col-sm-6 col-xs-12 keen-slider__slide"
                    key={collection.id}
                  >
                    <div className="nft_coll">
                      <div className="nft_wrap">
                        <Link to={`/item-details/${collection.nftId}`}>
                          <img
                            src={collection.nftImage}
                            className="lazy img-fluid"
                            alt=""
                          />
                        </Link>
                      </div>
                      <div className="nft_coll_pp">
                        <Link to={`/author/${collection.authorId}`}>
                          <img
                            className="lazy pp-coll"
                            src={collection.authorImage}
                            alt=""
                          />
                        </Link>
                        <i className="fa fa-check"></i>
                      </div>
                      <div className="nft_coll_info">
                        <Link to="/explore">
                          <h4>{collection.title}</h4>
                        </Link>
                        <span>ERC-{collection.code}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HotCollections;
