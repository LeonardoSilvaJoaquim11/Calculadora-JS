import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { Button } from 'react-native-paper';
import { useState } from 'react';

export default function App() {

  const [valor, setValor] = useState('');
  const [anterior, setAnterior] = useState(null);
  const [operador, setOperador] = useState(null);
  const [resultado, setResultado] = useState(''); 

  function adicionarNumero(num) {
    if (num === ',' && valor.includes(',')) return;
    if (resultado !== '') setResultado(''); 
    setValor(valor + num);
  }

  function escolherOperador(op) {
    if (valor === '') return;
    setAnterior(parseFloat(valor.replace(',', '.')));
    setOperador(op);
    setValor('');
  }

  function calcular() {
    if (valor === '' || anterior === null || operador === null) return;

    const numValor = parseFloat(valor.replace(',', '.'));

    let resultadoCalc;

    if (operador === '+') resultadoCalc = anterior + numValor;
    if (operador === '-') resultadoCalc = anterior - numValor;
    if (operador === 'x') resultadoCalc = anterior * numValor;
    if (operador === '/') resultadoCalc = anterior / numValor;

    setResultado(resultadoCalc.toString().replace('.', ','));
    setValor('');
    setAnterior(null);
    setOperador(null);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Calculadora</Text>

      <View style={styles.botoesContainer}>
        {['7','8','9','/','4','5','6','x','1','2','3','-','.', '0','=','+'].map((item, index) => {
          if (['+','-','x','/'].includes(item)) {
            return (
              <Button
                key={index}
                style={styles.botao}
                mode="contained"
                onPress={() => escolherOperador(item === '/' ? '/' : item)}
              >
                {item}
              </Button>
            );
          } else if (item === '=') {
            return (
              <Button
                key={index}
                style={styles.botao}
                mode="contained"
                onPress={calcular}
              >
                {item}
              </Button>
            );
          } else {
            return (
              <Button
                key={index}
                style={styles.botao}
                mode="contained"
                onPress={() => adicionarNumero(item === '.' ? ',' : item)}
              >
                {item === '.' ? ',' : item}
              </Button>
            );
          }
        })}
      </View>

      <Text style={styles.display}>
        {valor !== '' ? valor : resultado !== '' ? resultado : '0'}
      </Text>

      <StatusBar style="auto" />
    </View>
  )
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  titulo: {
    fontSize: 30,
    marginBottom: 20,
  },
  display: {
    fontSize: 40,
    marginBottom: 20,
  },
  botoesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    width: '100%',
  },
  botao: {
    width: '20%',
    margin: 5,
  },
});