import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Info from "../components/CoinPage/Info";
import LineChart from "../components/CoinPage/LineChart";
import SelectDays from "../components/CoinPage/SelectDays";
import ToggleComponents from "../components/CoinPage/ToggleComponent";
import Button from "../components/Common/Button";
import Header from "../components/Common/Header";
import Loader from "../components/Common/Loader";
import List from "../components/Dashboard/List";
import { getCoinData } from "../functions/getCoinData";
import { getPrices } from "../functions/getPrices";
import { settingChartData } from "../functions/settingChartData";
import { settingCoinObject } from "../functions/settingCoinObject";
import { SelectChangeEvent } from "@mui/material";

function Coin() {
  const { id } = useParams();
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [chartData, setChartData] = useState({ labels: [], datasets: [{}] });
  const [coin, setCoin] = useState<any>({});
  const [days, setDays] = useState(30);
  const [priceType, setPriceType] = useState("prices");

  useEffect(() => {
    if (id) {
      getData();
    }
  }, [id]);

  const getData = async () => {
    setLoading(true);
    try {
      let coinData = await getCoinData(id || "", setError);
      console.log("Coin DATA>>>>", coinData);
      settingCoinObject(coinData, setCoin);
      if (coinData) {
        const prices = await getPrices(id || "", days, priceType, setError);
        console.log("Prices Data for Chart:", prices); // Debug log
        if (prices) {
          settingChartData(setChartData, prices);
        }
      }
    } catch (e) {
      console.log(e);
      setError(true);
    }
    setLoading(false);
  };

  const handleDaysChange = async (event: SelectChangeEvent<number>) => {
    setLoading(true);
    try {
      const newDays = Number(event.target.value);
      setDays(newDays);
      const prices = await getPrices(id || "", newDays, priceType, setError);
      console.log("Prices (Days Change):", prices); // Debug log
      if (prices) {
        settingChartData(setChartData, prices);
      }
    } catch (e) {
      console.log(e);
      setError(true);
    }
    setLoading(false);
  };

  const handlePriceTypeChange = async (
    event: React.MouseEvent<HTMLElement>,
    newPriceType: string
  ) => {
    setLoading(true);
    try {
      setPriceType(newPriceType);
      const prices = await getPrices(id || "", days, newPriceType, setError);
      console.log("Prices (Type Change):", prices); // Debug log
      if (prices) {
        settingChartData(setChartData, prices);
      }
    } catch (e) {
      console.log(e);
      setError(true);
    }
    setLoading(false);
  };

  console.log("Render State:", { error, loading, coinId: coin.id }); // Render debug log
  return (
    <>
      <Header />
      {!error && !loading && coin.id ? (
        <>
          <div className="grey-wrapper">
            <table>
              <tbody>
                <List coin={coin} delay={0.5} />
              </tbody>
            </table>
          </div>
          <div className="grey-wrapper">
            <SelectDays handleDaysChange={handleDaysChange} days={days} />
            <ToggleComponents
              priceType={priceType}
              handlePriceTypeChange={handlePriceTypeChange}
            />
            <LineChart chartData={chartData} />
          </div>
          <Info title={coin.name} desc={coin.desc} />
        </>
      ) : error ? (
        <div>
          <h1 style={{ textAlign: "center" }}>
            Sorry, Couldn't find the coin you're looking for 😞
          </h1>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              margin: "2rem",
            }}
          >
            <a href="/dashboard">
              <Button text="Dashboard" />
            </a>
          </div>
        </div>
      ) : (
        <Loader />
      )}
    </>
  );
}

export default Coin;
