---
name: dlib
description: Working with dlib C++ library for machine learning, computer vision, and deep learning. Use this when users need help with dlib projects, face detection, object detection, machine learning algorithms, image processing, or building C++ ML applications. Covers installation, compilation, common patterns, and best practices for dlib.
---

# dlib C++ Library

dlib is a modern C++ toolkit containing machine learning algorithms and tools for creating real-world applications. It's widely used for computer vision, deep learning, numerical optimization, and more.

## Core Capabilities

dlib provides:
- **Face Detection & Recognition**: Pre-trained models for face detection, facial landmark detection, and face recognition
- **Object Detection**: HOG, FHOG, and CNN-based object detectors
- **Deep Learning**: DNN training and inference with a clean C++ API
- **Machine Learning**: SVMs, decision trees, clustering, regression
- **Image Processing**: Filtering, transforms, feature extraction
- **Optimization**: Linear algebra, numerical optimization algorithms
- **GUI Tools**: Simple cross-platform GUI for visualization

## Installation & Setup

### Basic Installation

**Linux (Ubuntu/Debian)**:
```bash
# Install dependencies
sudo apt-get update
sudo apt-get install build-essential cmake libx11-dev libgtk-3-dev

# Install dlib
git clone https://github.com/davisking/dlib.git
cd dlib
mkdir build && cd build
cmake ..
cmake --build . --config Release
sudo make install
```

**macOS**:
```bash
# Using Homebrew
brew install dlib

# Or build from source
git clone https://github.com/davisking/dlib.git
cd dlib
mkdir build && cd build
cmake ..
cmake --build . --config Release
sudo make install
```

**Windows**:
```bash
# Using vcpkg
vcpkg install dlib

# Or use CMake with Visual Studio
git clone https://github.com/davisking/dlib.git
cd dlib
mkdir build && cd build
cmake ..
cmake --build . --config Release
```

### Python Binding
```bash
pip install dlib
```

## Project Setup with CMake

**CMakeLists.txt**:
```cmake
cmake_minimum_required(VERSION 3.8)
project(my_dlib_project)

# Find dlib
find_package(dlib REQUIRED)

# Add executable
add_executable(my_app main.cpp)

# Link dlib
target_link_libraries(my_app dlib::dlib)

# C++11 or later required
set_target_properties(my_app PROPERTIES CXX_STANDARD 11)
```

**Basic compilation**:
```bash
mkdir build && cd build
cmake ..
cmake --build . --config Release
```

## Common Use Cases

### 1. Face Detection

```cpp
#include <dlib/image_processing/frontal_face_detector.h>
#include <dlib/image_io.h>
#include <dlib/gui_widgets.h>

int main() {
    // Load the face detector
    dlib::frontal_face_detector detector = dlib::get_frontal_face_detector();

    // Load an image
    dlib::array2d<dlib::rgb_pixel> img;
    dlib::load_image(img, "image.jpg");

    // Detect faces
    std::vector<dlib::rectangle> faces = detector(img);

    // Display results
    std::cout << "Found " << faces.size() << " faces" << std::endl;

    return 0;
}
```

### 2. Facial Landmark Detection

```cpp
#include <dlib/image_processing.h>
#include <dlib/image_processing/frontal_face_detector.h>
#include <dlib/image_io.h>

int main() {
    // Load models
    dlib::frontal_face_detector detector = dlib::get_frontal_face_detector();
    dlib::shape_predictor sp;
    dlib::deserialize("shape_predictor_68_face_landmarks.dat") >> sp;

    // Load image
    dlib::array2d<dlib::rgb_pixel> img;
    dlib::load_image(img, "face.jpg");

    // Detect faces
    std::vector<dlib::rectangle> faces = detector(img);

    // Get landmarks for each face
    for (auto face : faces) {
        dlib::full_object_detection shape = sp(img, face);
        std::cout << "Found " << shape.num_parts() << " landmarks" << std::endl;

        // Access individual landmarks
        for (int i = 0; i < shape.num_parts(); ++i) {
            dlib::point p = shape.part(i);
            std::cout << "Landmark " << i << ": (" << p.x() << ", " << p.y() << ")" << std::endl;
        }
    }

    return 0;
}
```

### 3. Face Recognition

```cpp
#include <dlib/dnn.h>
#include <dlib/image_processing.h>
#include <dlib/image_processing/frontal_face_detector.h>
#include <dlib/image_io.h>

// Face recognition network type
template <template <int,template<typename>class,int,typename> class block, int N, template<typename>class BN, typename SUBNET>
using residual = dlib::add_prev1<block<N,BN,1,dlib::tag1<SUBNET>>>;

template <int N, template <typename> class BN, int stride, typename SUBNET>
using block  = BN<dlib::con<N,3,3,1,1,dlib::relu<BN<dlib::con<N,3,3,stride,stride,SUBNET>>>>>;

template <int N, typename SUBNET> using ares      = dlib::relu<residual<block,N,dlib::affine,SUBNET>>;
template <int N, typename SUBNET> using ares_down = dlib::relu<residual<block,N,dlib::affine,SUBNET>>;

template <typename SUBNET> using alevel0 = ares_down<256,SUBNET>;
template <typename SUBNET> using alevel1 = ares<256,ares<256,ares_down<256,SUBNET>>>;
template <typename SUBNET> using alevel2 = ares<128,ares<128,ares_down<128,SUBNET>>>;
template <typename SUBNET> using alevel3 = ares<64,ares<64,ares<64,ares_down<64,SUBNET>>>>;
template <typename SUBNET> using alevel4 = ares<32,ares<32,ares<32,SUBNET>>>;

using anet_type = dlib::loss_metric<dlib::fc_no_bias<128,dlib::avg_pool_everything<
                            alevel0<
                            alevel1<
                            alevel2<
                            alevel3<
                            alevel4<
                            dlib::max_pool<3,3,2,2,dlib::relu<dlib::affine<dlib::con<32,7,7,2,2,
                            dlib::input_rgb_image_sized<150>
                            >>>>>>>>>>>>;

int main() {
    // Load models
    dlib::frontal_face_detector detector = dlib::get_frontal_face_detector();
    dlib::shape_predictor sp;
    dlib::deserialize("shape_predictor_5_face_landmarks.dat") >> sp;

    anet_type net;
    dlib::deserialize("dlib_face_recognition_resnet_model_v1.dat") >> net;

    // Load and process images
    dlib::array2d<dlib::rgb_pixel> img1, img2;
    dlib::load_image(img1, "person1.jpg");
    dlib::load_image(img2, "person2.jpg");

    // Detect and extract face descriptors
    auto faces1 = detector(img1);
    auto faces2 = detector(img2);

    if (faces1.size() > 0 && faces2.size() > 0) {
        auto shape1 = sp(img1, faces1[0]);
        auto shape2 = sp(img2, faces2[0]);

        dlib::matrix<dlib::rgb_pixel> face_chip1, face_chip2;
        dlib::extract_image_chip(img1, dlib::get_face_chip_details(shape1, 150, 0.25), face_chip1);
        dlib::extract_image_chip(img2, dlib::get_face_chip_details(shape2, 150, 0.25), face_chip2);

        std::vector<dlib::matrix<dlib::rgb_pixel>> faces = {face_chip1, face_chip2};
        std::vector<dlib::matrix<float,0,1>> face_descriptors = net(faces);

        // Compare faces using Euclidean distance
        double distance = dlib::length(face_descriptors[0] - face_descriptors[1]);
        std::cout << "Face distance: " << distance << std::endl;

        if (distance < 0.6) {
            std::cout << "Same person" << std::endl;
        } else {
            std::cout << "Different people" << std::endl;
        }
    }

    return 0;
}
```

### 4. Object Detection with HOG

```cpp
#include <dlib/svm_threaded.h>
#include <dlib/gui_widgets.h>
#include <dlib/image_processing.h>
#include <dlib/data_io.h>

int main() {
    typedef dlib::scan_fhog_pyramid<dlib::pyramid_down<6>> image_scanner_type;

    dlib::object_detector<image_scanner_type> detector;
    dlib::deserialize("object_detector.svm") >> detector;

    // Load and process image
    dlib::array2d<dlib::rgb_pixel> img;
    dlib::load_image(img, "test.jpg");

    std::vector<dlib::rectangle> detections = detector(img);

    std::cout << "Found " << detections.size() << " objects" << std::endl;

    // Visualize results
    dlib::image_window win;
    win.clear_overlay();
    win.set_image(img);
    win.add_overlay(detections, dlib::rgb_pixel(255, 0, 0));

    return 0;
}
```

### 5. Training a Simple Classifier

```cpp
#include <dlib/svm.h>
#include <iostream>
#include <vector>

int main() {
    // Define sample type
    typedef dlib::matrix<double, 2, 1> sample_type;
    typedef dlib::radial_basis_kernel<sample_type> kernel_type;

    // Create training samples
    std::vector<sample_type> samples;
    std::vector<double> labels;

    // Add positive samples
    sample_type s;
    s(0) = 1; s(1) = 1; samples.push_back(s); labels.push_back(+1);
    s(0) = 2; s(1) = 2; samples.push_back(s); labels.push_back(+1);

    // Add negative samples
    s(0) = -1; s(1) = -1; samples.push_back(s); labels.push_back(-1);
    s(0) = -2; s(1) = -2; samples.push_back(s); labels.push_back(-1);

    // Train SVM
    dlib::svm_c_trainer<kernel_type> trainer;
    trainer.set_kernel(kernel_type(0.1));
    trainer.set_c(10);

    dlib::decision_function<kernel_type> df = trainer.train(samples, labels);

    // Test
    s(0) = 1.5; s(1) = 1.5;
    std::cout << "Prediction: " << df(s) << std::endl;

    return 0;
}
```

### 6. Deep Learning - Custom Network

```cpp
#include <dlib/dnn.h>
#include <dlib/data_io.h>

// Define a simple CNN architecture
using namespace dlib;
using net_type = loss_multiclass_log<
                    fc<10,
                    relu<fc<84,
                    relu<fc<120,
                    max_pool<2,2,2,2,relu<con<16,5,5,1,1,
                    max_pool<2,2,2,2,relu<con<6,5,5,1,1,
                    input<matrix<unsigned char>>
                    >>>>>>>>>>>>;

int main() {
    net_type net;

    // Load training data (MNIST example)
    std::vector<matrix<unsigned char>> training_images;
    std::vector<unsigned long> training_labels;

    // Training loop
    dnn_trainer<net_type> trainer(net);
    trainer.set_learning_rate(0.01);
    trainer.set_min_learning_rate(0.00001);
    trainer.set_mini_batch_size(128);
    trainer.be_verbose();

    // Train the network
    trainer.train(training_images, training_labels);

    // Save the network
    net.clean();
    serialize("mnist_network.dat") << net;

    return 0;
}
```

## Best Practices

### 1. Memory Management
- Use dlib's smart containers: `dlib::array2d`, `dlib::matrix`
- These handle memory automatically and are optimized for ML operations

### 2. Performance Optimization
- Compile with optimizations: `cmake --build . --config Release`
- Use CUDA for deep learning: `set(DLIB_USE_CUDA ON)` in CMake
- Enable AVX instructions for faster computations

### 3. Pre-trained Models
Download from dlib's model repository:
- Face detection: Built-in with `get_frontal_face_detector()`
- 68-point face landmarks: `shape_predictor_68_face_landmarks.dat`
- 5-point face landmarks: `shape_predictor_5_face_landmarks.dat`
- Face recognition: `dlib_face_recognition_resnet_model_v1.dat`

Get models from: http://dlib.net/files/

### 4. Error Handling
```cpp
try {
    dlib::array2d<dlib::rgb_pixel> img;
    dlib::load_image(img, "image.jpg");
} catch (dlib::image_load_error& e) {
    std::cerr << "Error loading image: " << e.what() << std::endl;
}
```

### 5. Visualization
```cpp
#include <dlib/gui_widgets.h>

dlib::image_window win;
win.set_image(img);
win.add_overlay(rectangles, dlib::rgb_pixel(255, 0, 0));
win.wait_until_closed();
```

## Common Patterns

### Loading and Saving Models
```cpp
// Serialize (save)
dlib::serialize("model.dat") << detector;

// Deserialize (load)
dlib::deserialize("model.dat") >> detector;
```

### Image Format Conversion
```cpp
// Convert between different image types
dlib::array2d<unsigned char> gray_img;
dlib::array2d<dlib::rgb_pixel> color_img;
dlib::assign_image(gray_img, color_img);  // Color to grayscale
```

### Resizing Images
```cpp
dlib::array2d<dlib::rgb_pixel> resized;
dlib::resize_image(original_img, resized, dlib::interpolate_bilinear());
```

## Troubleshooting

### Common Issues

**1. CMake can't find dlib**:
- Set `dlib_DIR`: `cmake -Ddlib_DIR=/path/to/dlib/build ..`
- Or install dlib system-wide: `sudo make install`

**2. Slow compilation**:
- Use precompiled headers
- Reduce optimization level during development: `-O1` instead of `-O3`

**3. CUDA errors**:
- Ensure CUDA toolkit is installed
- Set CUDA arch: `cmake -DCUDA_ARCH="-arch=sm_75" ..`
- Check GPU compatibility

**4. Missing model files**:
- Download from http://dlib.net/files/
- Place in working directory or specify full path

**5. Linker errors on Windows**:
- Ensure consistent Debug/Release builds
- Link against the correct C++ runtime

## Resources

- Official documentation: http://dlib.net/
- GitHub repository: https://github.com/davisking/dlib
- Examples: http://dlib.net/examples.html
- Model files: http://dlib.net/files/
- Python API: http://dlib.net/python/index.html

## Integration with Other Libraries

### OpenCV Integration
```cpp
#include <dlib/opencv.h>
#include <opencv2/opencv.hpp>

cv::Mat cv_img = cv::imread("image.jpg");
dlib::cv_image<dlib::bgr_pixel> dlib_img(cv_img);
// Now use dlib_img with dlib functions
```

### Python Bindings
```python
import dlib

# Face detection
detector = dlib.get_frontal_face_detector()
img = dlib.load_rgb_image("image.jpg")
faces = detector(img, 1)

# Facial landmarks
predictor = dlib.shape_predictor("shape_predictor_68_face_landmarks.dat")
for face in faces:
    landmarks = predictor(img, face)
```

## Summary

dlib is a powerful, production-ready C++ library for machine learning and computer vision. When working with dlib:

1. Start with pre-trained models for quick results
2. Use CMake for reliable cross-platform builds
3. Leverage dlib's optimized containers and algorithms
4. Enable GPU acceleration for deep learning tasks
5. Refer to the extensive examples at http://dlib.net/examples.html

The library excels at face-related tasks, object detection, and provides a clean API for deep learning without external dependencies beyond a C++ compiler.
