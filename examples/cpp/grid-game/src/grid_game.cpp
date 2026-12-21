#include "grid_game.hpp"

#include <stdexcept>
#include <utility>

namespace grid_game {

GridGame::GridGame(const int width, const int height, const Position start,
                   const Position goal, std::vector<Position> obstacles)
    : width_(width), height_(height), player_(start), goal_(goal),
      obstacles_(std::move(obstacles)) {
    if (width_ <= 0 || height_ <= 0) {
        throw std::invalid_argument("Grid dimensions must be positive.");
    }
    if (!inside(player_) || !inside(goal_)) {
        throw std::invalid_argument("Start and goal must be inside the grid.");
    }
    if (is_obstacle(player_) || is_obstacle(goal_)) {
        throw std::invalid_argument("Start and goal cannot be obstacles.");
    }
    won_ = (player_ == goal_);
}

MoveResult GridGame::move(const int dx, const int dy) {
    if (won_) {
        return MoveResult::already_won;
    }
    if ((dx == 0 && dy == 0) || dx < -1 || dx > 1 || dy < -1 || dy > 1) {
        throw std::invalid_argument("A move must be one grid step.");
    }

    const Position next{player_.x + dx, player_.y + dy};
    if (!inside(next)) {
        return MoveResult::blocked_by_wall;
    }
    if (is_obstacle(next)) {
        return MoveResult::blocked_by_obstacle;
    }

    player_ = next;
    won_ = (player_ == goal_);
    return MoveResult::moved;
}

Position GridGame::player_position() const noexcept { return player_; }
bool GridGame::has_won() const noexcept { return won_; }

std::string GridGame::render() const {
    std::string output;
    for (int y = 0; y < height_; ++y) {
        for (int x = 0; x < width_; ++x) {
            const Position cell{x, y};
            char symbol = '.';
            if (cell == player_) symbol = 'P';
            else if (cell == goal_) symbol = 'G';
            else if (is_obstacle(cell)) symbol = '#';
            output += symbol;
            if (x + 1 < width_) output += ' ';
        }
        output += '\n';
    }
    return output;
}

bool GridGame::inside(const Position position) const noexcept {
    return position.x >= 0 && position.y >= 0 &&
           position.x < width_ && position.y < height_;
}

bool GridGame::is_obstacle(const Position position) const noexcept {
    for (const Position obstacle : obstacles_) {
        if (obstacle == position) return true;
    }
    return false;
}

} // namespace grid_game
