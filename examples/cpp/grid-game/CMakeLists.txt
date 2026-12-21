cmake_minimum_required(VERSION 3.20)
project(cpp_game_foundations VERSION 1.0.0 LANGUAGES CXX)

set(CMAKE_CXX_STANDARD 20)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)

add_library(game_core src/grid_game.cpp)
target_include_directories(game_core PUBLIC include)

if(MSVC)
    target_compile_options(game_core PRIVATE /W4 /permissive-)
else()
    target_compile_options(game_core PRIVATE -Wall -Wextra -Wpedantic -Wconversion -Wshadow)
endif()

add_executable(grid_game src/main.cpp)
target_link_libraries(grid_game PRIVATE game_core)

enable_testing()
add_executable(game_tests tests/game_tests.cpp)
target_link_libraries(game_tests PRIVATE game_core)
add_test(NAME game_tests COMMAND game_tests)
