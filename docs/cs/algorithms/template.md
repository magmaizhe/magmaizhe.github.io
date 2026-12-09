---
title: 算法笔记模板（二分查找示例）
order: 10
---

# 算法笔记模板：二分查找

::: tip 使用说明
这是一篇标准算法笔记示例，展示了**思路拆解、复杂度标注、多语言代码块与易错点复盘**的排版方式。之后你发来的题解或课堂算法笔记，都会按类似清晰结构整理。
:::

## 1. 核心思想

在**单调有序**数组或满足**二段性**的答案空间中，每次通过比较中点 `mid` 将搜索区间缩小一半，从而在 $O(\log n)$ 时间内定位目标值或边界。

- **时间复杂度**：$O(\log n)$
- **空间复杂度**：$O(1)$

## 2. 标准闭区间模板

寻找第一个**大于等于 `target`** 的下标（`lower_bound`）：

::: code-group

```python [Python]
def lower_bound(nums: list[int], target: int) -> int:
    left, right = 0, len(nums) - 1
    while left <= right:
        mid = left + (right - left) // 2
        if nums[mid] >= target:
            right = mid - 1
        else:
            left = mid + 1
    return left
```

```cpp [C++]
int lowerBound(const vector<int>& nums, int target) {
    int left = 0, right = static_cast<int>(nums.size()) - 1;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (nums[mid] >= target) {
            right = mid - 1;
        } else {
            left = mid + 1;
        }
    }
    return left;
}
```

:::

## 3. 常见变体对照

| 需求 | 转化写法 |
| --- | --- |
| 第一个 $\ge x$ 的位置 | `lower_bound(nums, x)` |
| 第一个 $> x$ 的位置 | `lower_bound(nums, x + 1)` |
| 最后一个 $< x$ 的位置 | `lower_bound(nums, x) - 1` |
| 最后一个 $\le x$ 的位置 | `lower_bound(nums, x + 1) - 1` |

## 4. 易错点提醒

::: warning 边界与溢出
1. 在 C++ / Java 中使用 `left + (right - left) / 2` 防止 `(left + right)` 整型溢出。
2. 返回 `left` 前，如果题目要求“找不到返回 `-1`”，需检查 `left < len(nums) and nums[left] == target`。
:::
