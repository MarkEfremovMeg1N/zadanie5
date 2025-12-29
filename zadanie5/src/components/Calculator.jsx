import { useState } from "react";
import { InputNumber, Select, Button, Card, Typography } from "antd";

const { Option } = Select;
const { Title, Text } = Typography;

const products = [
  { id: 1, name: "Телефон", price: 200 },
  { id: 2, name: "Наушники", price: 350 },
  { id: 3, name: "Пауэрбанк", price: 500 },
];

export default function Calculator() {
  const [quantity, setQuantity] = useState(1);
  const [product, setProduct] = useState(products[0].price);
  const [result, setResult] = useState(null);

  const handleCalculate = () => {
    setResult(product * quantity);
  };

  return (
    <Card
      style={{
        maxWidth: 400,
        margin: "40px auto",
        padding: "20px",
        borderRadius: 12,
      }}
    >
      <Title level={3} style={{ textAlign: "center" }}>
        Калькулятор заказа
      </Title>

      <Text strong>Количество товара:</Text>
      <InputNumber
        min={1}
        value={quantity}
        onChange={setQuantity}
        style={{ width: "100%", marginBottom: 15 }}
      />

      <Text strong>Выберите товар:</Text>
      <Select
        value={product}
        onChange={setProduct}
        style={{ width: "100%", marginBottom: 20 }}
      >
        {products.map((p) => (
          <Option key={p.id} value={p.price}>
            {p.name} — {p.price} ₽
          </Option>
        ))}
      </Select>

      <Button type="primary" block onClick={handleCalculate}>
        Рассчитать стоимость
      </Button>

      {result !== null && (
        <Card
          style={{
            marginTop: 20,
            textAlign: "center",
            background: "#f6ffed",
            borderColor: "#b7eb8f",
          }}
        >
          <Title level={4}>Итого: {result} ₽</Title>
        </Card>
      )}
    </Card>
  );
}