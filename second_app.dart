import 'package:flutter/material.dart';

void main() {
  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return  MaterialApp(
      title: 'Counter App',
      home: CounterScreen(),
    );
  }
}

 class CounterScreen extends StatefulWidget {
  
  @override
 State<CounterScreen> createState() => _CounterScreenState();
 }

 class _CounterScreenState extends State<CounterScreen> {
  int _counter = 0;
  

  void _increment(){
    setState(() {
      _counter++;
    });
  }

  void _decrement(){
    setState(() {
      _counter--;
    });
  }
 

  @override
  Widget build(BuildContext context) {

    return Scaffold(
      appBar: AppBar (
        title:  const Text('"Count Me In" App'),
    ),
    body: Center (
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          Text('$_counter',
          style: const TextStyle(fontSize: 72),
          ),
          Text('Welcome to my first Click Counter App'),
          Container (child: Image.network('https://github.com/Dustin-ip.png', height: 150,
          ),
          ),
          Text('I am Dustin Curl C. Moyco, who develops this application!'),
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceEvenly,
        children: [
          FloatingActionButton(
            onPressed: _increment,
            tooltip: 'Add',
            child: const Icon(Icons.add),
          ),
          
        FloatingActionButton(onPressed: _decrement,
          tooltip: 'Subtract',
          child: const Icon(Icons.remove),
          ),
        ],
      ),
    ],
  ),
    ),
      );
  }
}
