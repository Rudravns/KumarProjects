import nn0 from "../../../../images/NN/0.png";
import nn1 from "../../../../images/NN/1.png";
import nn2 from "../../../../images/NN/2.png";
import nn3 from "../../../../images/NN/3.png";
import nn4 from "../../../../images/NN/4.png";
import nn5 from "../../../../images/NN/5.png";
import nn6 from "../../../../images/NN/6.png";
import nn7 from "../../../../images/NN/7.png";
import nn8 from "../../../../images/NN/8.png";
import nn9 from "../../../../images/NN/9.png";
import nnNone from "../../../../images/NN/None.png";

export default {
    id: "neural-network",
    status: "Completed",
    title: "Neural Network",
    category: ["AI / ML"],
    language: "Python / NumPy",
    date: "2026",

    summary:
        "From-scratch multi-layer perceptron trained on MNIST to recognize handwritten digits, with an interactive Pygame inference interface.",

    description:
        "Designed and implemented a fully connected neural network from scratch using Python and NumPy, without relying on deep learning frameworks. The model uses a multi-layer perceptron architecture with ReLU activation functions in its hidden layers and a Softmax output layer for classifying handwritten digits from 0–9. Implemented forward propagation, backpropagation, gradient computation, and model training using the MNIST dataset. The project also includes an interactive Pygame interface that allows users to draw handwritten digits on a canvas and receive real-time model predictions. Model weights can be saved and loaded through JSON serialization, allowing trained models to persist between sessions.",

    image: nn1,
    github: "https://replit.com/@-THE-CODER-/Neural-network-1",

    highlights: [
        "Implemented a multi-layer perceptron entirely from scratch using NumPy",
        "Developed forward propagation and backpropagation with custom gradient calculations",
        "Implemented ReLU hidden-layer activation and Softmax output classification",
        "Trained and evaluated the network using the MNIST handwritten digit dataset",
        "Created an interactive Pygame interface for drawing and recognizing handwritten digits",
        "Implemented JSON-based model persistence for saving and loading trained weights",
    ],

    gallery: [
        { src: nn0, caption: "Handwritten digit recognition: 0." },
        { src: nn1, caption: "Neural network project interface." },
        { src: nn2, caption: "Handwritten digit recognition: 2." },
        { src: nn3, caption: "Handwritten digit recognition: 3." },
        { src: nn4, caption: "Handwritten digit recognition: 4." },
        { src: nn5, caption: "Handwritten digit recognition: 5." },
        { src: nn6, caption: "Handwritten digit recognition: 6." },
        { src: nn7, caption: "Handwritten digit recognition: 7." },
        { src: nn8, caption: "Handwritten digit recognition: 8." },
        { src: nn9, caption: "Handwritten digit recognition: 9." },
        { src: nnNone, caption: "Recognition with no digit drawn." },
    ],
};
