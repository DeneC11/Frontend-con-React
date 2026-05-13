import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { BackButton } from "@/components/BackButton";


export default function CryptoDetailPage() {
  const { id } = useParams();
  const [coin, setCoin] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://api.coingecko.com/api/v3/coins/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setCoin(data);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <Skeleton className="h-40 w-full" />;
  }

  return (
    <div className="min-h-screen max-w-4xl mx-auto p-6 space-y-6">
      <BackButton />
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-4">
            <img src={coin.image.large} className="w-12 h-12" />
            {coin.name} ({coin.symbol.toUpperCase()})
          </CardTitle>
        </CardHeader>

        <CardContent>
          <p className="text-3xl font-bold">{coin.market_data.current_price.eur} €</p>
          <p
            className={
              coin.market_data.price_change_percentage_24h > 0
                ? "text-green-600"
                : "text-red-600"
            }
          >
            {coin.market_data.price_change_percentage_24h.toFixed(2)}%
          </p>
        </CardContent>
      </Card>

      <Tabs defaultValue="overview" className="flex flex-col gap-6">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="market">Market Data</TabsTrigger>
          <TabsTrigger value="about">About</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <Card className="p-4">
            <p className="text-lg">
              Ranking: #{coin.market_cap_rank}
            </p>
            <Separator className="my-4" />
            <p className="text-muted-foreground">
              {coin.description.en?.slice(0, 500) || "No description available."}
            </p>
          </Card>
        </TabsContent>

        <TabsContent value="market">
          <Card className="p-4 space-y-2">
            <p><strong>Market Cap:</strong> {coin.market_data.market_cap.eur.toLocaleString()} €</p>
            <p><strong>Volume 24h:</strong> {coin.market_data.total_volume.eur.toLocaleString()} €</p>
            <p><strong>Circulating Supply:</strong> {coin.market_data.circulating_supply.toLocaleString()}</p>
            <p><strong>Total Supply:</strong> {coin.market_data.total_supply?.toLocaleString() || "N/A"}</p>
          </Card>
        </TabsContent>

        <TabsContent value="about">
          <Card className="p-4">
            <p dangerouslySetInnerHTML={{ __html: coin.description.en }} />
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}