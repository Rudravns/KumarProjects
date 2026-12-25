import cnnImg from "../../../assets/projects/CNN.webp";
import cnn1 from "../../../../images/CNN/1.png";
import cnn2 from "../../../../images/CNN/2.png";
import cnn3 from "../../../../images/CNN/3.png";
import cnn4 from "../../../../images/CNN/4.png";
import cnn5 from "../../../../images/CNN/5.png";
import cnn6 from "../../../../images/CNN/6.png";
import cnn7 from "../../../../images/CNN/7.png";
import cnn8 from "../../../../images/CNN/8.png";
import cnn9 from "../../../../images/CNN/9.png";
import cnn10 from "../../../../images/CNN/10.png";
import cnn11 from "../../../../images/CNN/11.png";
import cnn12 from "../../../../images/CNN/12.png";
import cnn13 from "../../../../images/CNN/13.png";
import cnn14 from "../../../../images/CNN/14.png";

export default {
    id: "cnn",
    status: "Completed",
    title: "Convolutional Neural Network",
    category: ["AI / ML", "Featured"],
    language: "Python / NumPy",
    date: "Jun 2026",

    summary:
        "Framework-free CNN implemented from scratch using NumPy, featuring custom layers, backpropagation, and live image recognition.",

    description:
        "Designed and implemented a modular Convolutional Neural Network entirely from scratch using Python and NumPy, without relying on high-level deep learning frameworks such as PyTorch or TensorFlow. The architecture consists of independently implemented layers, including Conv2D, ReLU, MaxPool2D, Flatten, and Dense, each supporting forward and backward propagation. Developed the underlying mathematical operations for convolution, gradient computation, categorical cross-entropy loss, and stochastic gradient descent optimization. The network supports multiple image classification tasks, including grayscale EMNIST handwritten digit recognition and RGB-based Fruits-360 classification using 32×32 image inputs. Implemented a flexible data preprocessing pipeline featuring image resizing, letterboxing, transparency handling, and bounding-box cropping to accommodate real-world image inputs. The project also includes a dynamic network configuration system and an interactive Pygame inference canvas for real-time image classification, alongside binary model checkpointing for saving and loading trained weights.",

    image: cnnImg,
    github: "https://github.com/Rudravns/Convolutional-Neural-Network",

    highlights: [
        "Built a modular convolutional neural network entirely from scratch using Python and NumPy",
        "Implemented Conv2D, ReLU, MaxPool2D, Flatten, and Dense layers with forward and backward propagation",
        "Developed custom convolution operations, gradient calculations, and SGD optimization",
        "Implemented categorical cross-entropy loss and Softmax-based classification",
        "Trained models on EMNIST handwritten digits and Fruits-360 RGB image datasets",
        "Developed image preprocessing pipelines with resizing, letterboxing, transparency handling, and cropping",
        "Created a dynamic network configuration system using Python dictionaries",
        "Built an interactive Pygame inference canvas supporting real-time image classification",
        "Implemented binary model checkpointing using Python pickle serialization",
    ],

    gallery: [
        { src: cnn1, caption: "CNN project interface." },
        { src: cnn2, caption: "Convolutional neural network architecture." },
        { src: cnn3, caption: "Image classification and inference." },
        { src: cnn4, caption: "Additional CNN functionality." },
        { src: cnn5, caption: "CNN classification of number 0." },
        { src: cnn6, caption: "CNN classification of number 6." },
        { src: cnn7, caption: "CNN classification of number 1." },
        { src: cnn8, caption: "CNN classification of number 2." },
        { src: cnn9, caption: "CNN classification of number 3." },
        { src: cnn10, caption: "CNN classification of number 4." },
        { src: cnn11, caption: "CNN classification of number 5.." },
        { src: cnn12, caption: "CNN classification of number 7." },
        { src: cnn13, caption: "CNN classification of number 8." },
        { src: cnn14, caption: "CNN classification of number 9." },
    ],
};
