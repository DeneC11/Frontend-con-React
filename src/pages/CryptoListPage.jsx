import { useEffect, useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";

// 🔥 Nanostores
import { searchStore } from "@/stores/searchStore";
import { useStore } from "@nanostores/react";

export default function CryptoListPage() {
  const [coins, setCoins] = useState([]);
  const search = useStore(searchStore); // ← valor global del buscador
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(
      "https://api.coingecko.com/api/v3/coins/markets?vs_currency=eur&order=market_cap_desc&per_page=100&page=1&sparkline=false"
    )
      .then((res) => res.json())
      .then((data) => {
        setCoins(data);
        setLoading(false);
      });
  }, []);

  const filtered = coins.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen max-w-5xl mx-auto p-6 space-y-6">
      <h1 className="text-3xl font-bold">Criptomonedas</h1>

      <Input
        placeholder="Buscar criptomoneda..."
        value={search}
        onChange={(e) => searchStore.set(e.target.value)} // ← actualiza el store
        className="max-w-sm"
      />

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[...Array(8)].map((_, i) => (
            <Skeleton key={i} className="h-32 w-full" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((coin) => (
            <Link to={`/coin/${coin.id}`} key={coin.id}>
              <Card className="hover:shadow-lg transition cursor-pointer">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <img src={coin.image} className="w-8 h-8" />
                    {coin.name}
                    <Badge>{coin.symbol.toUpperCase()}</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-lg font-semibold">
                    {coin.current_price} €
                  </p>
                  <p
                    className={
                      coin.price_change_percentage_24h > 0
                        ? "text-green-600"
                        : "text-red-600"
                    }
                  >
                    {(coin.price_change_percentage_24h ?? 0).toFixed(2)}%
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}