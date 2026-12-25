window.SITE_DATA = (function () {
  const L = { 入门: '入门', 进阶: '进阶', 实战: '实战' };
  return {
    key: 'cpp',
    codeLang: 'C++17 / C++20',
    commentPrefix: '//',
    levels: ['入门', '进阶', '实战'],
    keywords: ['alignas','alignof','auto','bool','break','case','catch','char','char8_t','char16_t','char32_t','class','concept','const','consteval','constexpr','constinit','const_cast','continue','decltype','default','delete','do','double','dynamic_cast','else','enum','explicit','export','extern','false','float','for','friend','goto','if','inline','int','long','mutable','namespace','new','noexcept','nullptr','operator','private','protected','public','reinterpret_cast','requires','return','short','signed','sizeof','static','static_assert','static_cast','struct','switch','template','this','throw','true','try','typedef','typeid','typename','union','unsigned','using','virtual','void','while','override','final'],
    builtins: ['std','cout','cin','cerr','endl','vector','string','string_view','unique_ptr','shared_ptr','make_unique','make_shared','move','sort','find','accumulate','optional','array','map','unordered_map','set','function','format','println','size_t','printf','sqrt','iota','transform','begin','end','numeric_limits','nullptr_t'],
    stats: [
      { n: '12', label: '系统章节' },
      { n: '60+', label: '核心知识点' },
      { n: '12', label: '示例代码' },
      { n: '12', label: '随堂测验' }
    ],
    courses: [
      {
        id: 'toolchain', level: L['入门'], time: '约 20 分钟',
        title: '工具链与第一个程序',
        summary: '理解编译四步、头文件与命名空间，跑通第一个 C++ 程序。',
        points: [
          'C++ 是编译型静态类型语言：预处理 → 编译 → 汇编 → 链接，最终产出可执行文件。',
          '<code>#include &lt;iostream&gt;</code> 是预处理指令，把头文件内容文本展开到当前文件。',
          '<code>main</code> 是程序入口，返回 int；<code>return 0</code> 表示成功。',
          '<code>std::</code> 是标准库命名空间，避免在头文件里写 <code>using namespace std;</code>。',
          '常用构建命令：<code>g++ -std=c++20 -Wall -Wextra -O2 main.cpp -o app</code>。'
        ],
        code: `#include <iostream>
#include <string>

int main() {
    std::string name = "C++";
    std::cout << "Hello, " << name << "!\\n";
    std::cout << "int 大小: " << sizeof(int) << " 字节\\n";
    return 0;
}`,
        quiz: { q: 'C++ 程序从源码到可执行文件，正确顺序是？', options: ['编译→预处理→汇编→链接', '预处理→编译→汇编→链接', '链接→编译→汇编→预处理', '汇编→编译→预处理→链接'], answer: 1, explain: '预处理展开头文件与宏，编译生成汇编，汇编转成目标文件，最后链接标准库与其它目标文件生成可执行程序。' }
      },
      {
        id: 'types', level: L['入门'], time: '约 25 分钟',
        title: '变量、类型与 auto',
        summary: '掌握值类别、初始化方式与类型推导，避开未定义行为。',
        points: [
          '基础类型：bool、char、int / long long、float / double、size_t；宽度随平台变化，需要固定宽度用 <code>&lt;cstdint&gt;</code> 的 int32_t 等。',
          '优先用列表初始化 <code>int x{42};</code>，它会阻止窄化转换（如 double 转 int）。',
          '<code>auto</code> 由初始化表达式推导类型，会丢掉顶层 const 与引用；需要保留写 <code>const auto&amp;</code>。',
          '<code>constexpr</code> 表示编译期可求值；<code>consteval</code> 强制编译期执行。',
          '未初始化的局部变量是未定义行为；声明即初始化是好习惯。指针空值用 <code>nullptr</code>，别用 NULL 或 0。'
        ],
        code: `#include <iostream>
#include <vector>
#include <type_traits>

constexpr int square(int n) { return n * n; }

int main() {
    auto xs = std::vector<int>{1, 2, 3};   // 推导为 std::vector<int>
    const auto& ref = xs;
    auto n = 42;                           // int
    auto d = 3.14;                         // double

    static_assert(square(5) == 25);        // 编译期检查
    std::cout << xs.size() << " " << ref.size() << " " << n + 1 << " " << d << "\\n";
    std::cout << std::boolalpha << std::is_same_v<decltype(n), int> << "\\n";
}`,
        quiz: { q: '关于 auto 推导，哪项正确？', options: ['auto 会保留引用和顶层 const', 'auto 默认去掉引用与顶层 const，需要时写 const auto&', 'auto 只能用于函数返回值', 'auto 变量可以不初始化'], answer: 1, explain: 'auto 按值推导，剥离引用与顶层 const；想保留要显式写 const auto& 或 decltype(auto)。auto 必须有初始化表达式。' }
      },
      {
        id: 'flow', level: L['入门'], time: '约 25 分钟',
        title: '控制流、表达式与作用域',
        summary: '条件、循环、switch 与短路求值，写出可预测的控制流。',
        points: [
          '<code>if / else if / else</code> 与 <code>switch</code>；switch 的 case 记得 break，C++17 可用 <code>[[fallthrough]]</code> 显式声明贯穿。',
          '<code>&amp;&amp;</code> 与 <code>||</code> 短路求值，别在右侧放有副作用的关键逻辑。',
          '范围 for：<code>for (const auto&amp; x : container)</code>；只读用 const 引用避免拷贝。',
          '<code>break</code> / <code>continue</code> 只影响最近一层循环；<code>goto</code> 基本不用。',
          'C++17 支持 <code>if constexpr</code>（模板里按编译期条件实例化）与带初始化器的 if / switch。'
        ],
        code: `#include <iostream>
#include <vector>

int main() {
    std::vector<int> v{3, 8, 5, 13, 2};

    for (const auto& x : v) {
        if (x < 5) continue;
        if (x > 10) { std::cout << "大数 " << x << "\\n"; break; }
        std::cout << x << " ";
    }
    std::cout << "\\n";

    if (int found = v[0]; found % 2 == 1) {
        std::cout << "首元素是奇数: " << found << "\\n";
    }

    int a = 0, b = 1;
    std::cout << (a && (b = 9)) << " " << b << "\\n";  // 短路，b 不变
}`,
        quiz: { q: '<code>int a=0, b=1; a && (b=9);</code> 执行后 b 是？', options: ['9', '1', '0', '不确定'], answer: 1, explain: '&& 短路求值：左侧 a 为 0（假），右侧表达式根本不会执行，b 保持 1。' }
      },
      {
        id: 'function', level: L['入门'], time: '约 30 分钟',
        title: '函数、重载与值传递',
        summary: '理解声明/定义分离、参数传递方式与重载决议。',
        points: [
          '声明放头文件、定义放 .cpp；<code>inline</code> 或模板定义通常放在头文件。',
          '三种传参：按值（拷贝）、按引用 <code>T&amp;</code>（可修改）、按 const 引用 <code>const T&amp;</code>（大对象只读首选）。',
          '函数重载靠参数类型/数量区分，返回值不参与重载；<code>const</code> 成员函数也可构成重载。',
          '<code>noexcept</code> 声明不抛异常；移动构造与析构默认应 noexcept。',
          'C++20 可用 <code>[[nodiscard]]</code> 提醒别丢返回值，用 concepts 约束模板参数。'
        ],
        code: `#include <iostream>
#include <string>
#include <vector>

void show(int x) { std::cout << "int: " << x << "\\n"; }
void show(const std::string& s) { std::cout << "string: " << s << "\\n"; }

void scale(std::vector<int>& v, int k) {   // 引用，原地修改
    for (auto& x : v) x *= k;
}

[[nodiscard]] int area(int w, int h) noexcept { return w * h; }

int main() {
    show(7);
    show(std::string{"cpp"});
    auto v = std::vector<int>{1, 2, 3};
    scale(v, 3);
    std::cout << v[0] << " " << area(3, 4) << "\\n";
}`,
        quiz: { q: '函数接收一个很大的只读对象，最合适的参数形式是？', options: ['T obj', 'T& obj', 'const T& obj', 'T* obj 且允许为空'], answer: 2, explain: 'const T& 既避免拷贝，又通过 const 保证不修改，是只读大对象的标准做法；小标量按值传更直接。' }
      },
      {
        id: 'pointer', level: L['进阶'], time: '约 35 分钟',
        title: '指针、引用与 const',
        summary: '分清指针与引用、顶层与底层 const，建立内存直觉。',
        points: [
          '指针是存放地址的变量，可为空、可重新指向；引用是别名，必须初始化且不能改绑。',
          '<code>&amp;</code> 取地址 / 声明引用，<code>*</code> 解引用 / 声明指针；<code>-></code> 等价于 <code>(*p).member</code>。',
          '<code>const T*</code> 指向常量（底层 const），<code>T* const</code> 是常量指针（顶层 const）。',
          '数组名多数场景退化为指向首元素的指针；指针算术要严格限制在数组范围内，越界是未定义行为。',
          '优先用引用表达「不会为空」，用 <code>std::optional&lt;T&amp;&gt;</code> 或指针表达「可能为空」。'
        ],
        code: `#include <iostream>
#include <vector>

int main() {
    int x = 10;
    int& r = x;            // 引用：别名
    int* p = &x;           // 指针：地址
    r = 20;
    std::cout << x << " " << *p << "\\n";

    const int* cp = &x;    // 不能通过 cp 改 x
    int* const pc = &x;    // pc 不能改指向
    // *cp = 1;            // 编译错误
    *pc = 30;
    std::cout << x << "\\n";

    std::vector<int> v{1, 2, 3};
    int* first = v.data();
    std::cout << *(first + 1) << "\\n";   // 指针算术
}`,
        quiz: { q: '<code>const int* p</code> 与 <code>int* const p</code> 的区别是？', options: ['两者完全相同', '前者不能改指向的值，后者不能改指针本身', '前者不能改指针本身，后者不能改指向的值', '都不能修改'], answer: 1, explain: '看 const 在 * 的哪一侧：const int* 是底层 const（所指内容只读），int* const 是顶层 const（指针本身不可改绑）。' }
      },
      {
        id: 'sequence', level: L['入门'], time: '约 30 分钟',
        title: '数组、string 与 vector',
        summary: '从 C 风格数组过渡到标准容器，理解连续内存与迭代器。',
        points: [
          'C 风格数组 <code>int a[5]</code> 长度固定、不自带边界检查；优先用 <code>std::array&lt;T,N&gt;</code> 或 <code>std::vector&lt;T&gt;</code>。',
          '<code>std::vector</code> 动态扩容（通常倍增），<code>size()</code> / <code>capacity()</code> / <code>reserve()</code> 控制内存。',
          '<code>std::string</code> 是真正的字符串对象，<code>std::string_view</code> 是只读视图、不拥有内存，注意悬垂风险。',
          '<code>v[i]</code> 不检查越界，<code>v.at(i)</code> 抛 <code>std::out_of_range</code>；迭代器失效是常见 bug 源。',
          '插入删除优先用容器成员函数（如 <code>push_back</code>、<code>erase</code>），别手工管理内存。'
        ],
        code: `#include <array>
#include <iostream>
#include <string>
#include <string_view>
#include <vector>

int main() {
    std::array<int, 3> fixed{1, 2, 3};
    std::vector<std::string> names;
    names.reserve(3);
    names.push_back("Ada");
    names.emplace_back("Bjarne");

    std::string s = "hello cpp";
    std::string_view sv{s};
    std::cout << fixed[2] << " " << s.substr(0, 5) << " "
              << sv << " " << names.size() << "/" << names.capacity() << "\\n";

    for (auto it = names.begin(); it != names.end(); ++it)
        std::cout << *it << " ";
}`,
        quiz: { q: '关于 std::string_view，最重要的注意点是？', options: ['它拥有字符串内存', '它只是视图，底层字符串销毁或改动后可能悬垂', '它不能用于函数参数', '它总是比 std::string 慢'], answer: 1, explain: 'string_view 不拥有数据，只记录指针与长度；原 string 被销毁或发生扩容/改写后，视图就可能悬垂，别长期保存。' }
      },
      {
        id: 'class', level: L['进阶'], time: '约 35 分钟',
        title: '类、构造与 RAII',
        summary: '掌握构造/析构、特殊成员函数与资源获取即初始化。',
        points: [
          '<code>class</code> 默认 private，<code>struct</code> 默认 public；成员初始化列表比构造函数体内赋值更高效。',
          '三/五法则：若需自定义析构、拷贝构造、拷贝赋值、移动构造、移动赋值之一，通常要一起考虑；现代 C++ 推崇 Rule of Zero（用标准容器管理资源）。',
          'RAII：在构造中获取资源、析构中释放，异常发生时也能正确清理，这是 C++ 资源管理的基石。',
          '<code>explicit</code> 防止单参数构造函数隐式转换；<code>= delete</code> 禁用不需要的拷贝。',
          '成员函数后加 <code>const</code> 表示不修改对象状态；<code>mutable</code> 成员是例外。'
        ],
        code: `#include <iostream>
#include <vector>

class Buffer {
public:
    explicit Buffer(std::size_t n) : data_(n, 0) {
        std::cout << "获取 " << n << " 个元素\\n";
    }
    ~Buffer() { std::cout << "释放资源\\n"; }   // RAII

    Buffer(const Buffer&) = delete;
    Buffer& operator=(const Buffer&) = delete;

    std::size_t size() const noexcept { return data_.size(); }
    int& operator[](std::size_t i) { return data_[i]; }

private:
    std::vector<int> data_;
};

int main() {
    Buffer b(4);
    b[0] = 42;
    std::cout << b.size() << " " << b[0] << "\\n";
}`,
        quiz: { q: 'RAII 的核心思想是？', options: ['用垃圾回收器自动清理', '把资源生命周期绑定到对象生命周期，构造获取、析构释放', '所有对象都用 new 创建', '手动调用 close 函数'], answer: 1, explain: 'RAII 借助栈对象析构的确定性，保证异常等路径下资源也能释放，是智能指针、锁守卫、容器背后的统一思想。' }
      },
      {
        id: 'polymorphism', level: L['进阶'], time: '约 35 分钟',
        title: '继承、虚函数与多态',
        summary: '理解动态绑定、虚析构、override 与接口设计。',
        points: [
          '<code>virtual</code> 启用动态绑定，通过基类指针/引用调用时执行派生类版本；用 <code>override</code> 让编译器帮忙检查签名。',
          '基类若会被多态删除，析构函数必须是 virtual，否则只调用基类析构导致资源泄漏。',
          '纯虚函数 <code>= 0</code> 定义抽象基类（接口）；<code>final</code> 阻止进一步继承或重写。',
          '默认参数是静态绑定的，别在虚函数里改默认参数值。',
          '优先组合而非继承；确需多态时也考虑 <code>std::variant</code> + visit 等静态多态方案。'
        ],
        code: `#include <iostream>
#include <memory>
#include <vector>

struct Shape {
    virtual ~Shape() = default;                 // 虚析构
    virtual double area() const = 0;            // 纯虚
    virtual const char* name() const { return "Shape"; }
};

struct Circle : Shape {
    explicit Circle(double r) : r_(r) {}
    double area() const override { return 3.14159 * r_ * r_; }
    const char* name() const override { return "Circle"; }
private:
    double r_;
};

int main() {
    std::vector<std::unique_ptr<Shape>> shapes;
    shapes.push_back(std::make_unique<Circle>(2.0));
    for (const auto& s : shapes)
        std::cout << s->name() << " " << s->area() << "\\n";
}`,
        quiz: { q: '通过基类指针 delete 派生类对象时，为什么基类析构要声明为 virtual？', options: ['为了加快析构', '否则只调用基类析构，派生类资源泄漏（未定义行为）', '为了允许多重继承', '没有区别'], answer: 1, explain: '非虚析构是静态绑定，delete 基类指针只会调用基类析构；派生类部分未清理，属于未定义行为。' }
      },
      {
        id: 'template', level: L['进阶'], time: '约 35 分钟',
        title: '模板与泛型编程',
        summary: '函数模板、类模板、编译期多态与 C++20 concepts。',
        points: [
          '模板在编译期按实参类型实例化，属于静态多态，零运行时开销但可能带来代码膨胀。',
          '<code>template&lt;typename T&gt;</code> 定义函数/类模板；<code>typename</code> 与 <code>class</code> 在此等价。',
          '模板定义通常必须放在头文件（实例化点要看到定义）；<code>auto</code> 返回类型配合 <code>decltype</code> 使用。',
          'C++20 concepts 用 <code>requires</code> / 标准 concept 约束类型，报错更可读，替代部分 SFINAE 技巧。',
          '变参模板与折叠表达式处理任意数量参数；<code>if constexpr</code> 在编译期裁剪分支。'
        ],
        code: `#include <concepts>
#include <iostream>
#include <vector>

template <typename T>
T my_max(T a, T b) { return a > b ? a : b; }

template <std::integral T>
T twice(T x) { return x * 2; }        // concept 约束

template <typename... Args>
auto sum(Args... args) { return (args + ... + 0); }   // 折叠表达式

template <typename T>
void dump(const std::vector<T>& v) {
    if constexpr (requires { std::cout << v[0]; })
        for (const auto& x : v) std::cout << x << " ";
}

int main() {
    std::cout << my_max(3, 7) << " " << twice(5) << " " << sum(1, 2, 3.5) << "\\n";
    dump(std::vector<int>{1, 2, 3});
}`,
        quiz: { q: 'C++20 concepts 相比传统 SFINAE 最主要的收益是？', options: ['让模板运行更快', '给模板参数加可读的约束并给出清晰报错', '减少编译时间一定成立', '允许运行时类型转换'], answer: 1, explain: 'concepts 把「类型需要满足什么」写进接口，编译器能在不满足时给出明确诊断，代码意图也更清晰。' }
      },
      {
        id: 'stl', level: L['进阶'], time: '约 35 分钟',
        title: 'STL 容器、迭代器与算法',
        summary: '按场景选容器，用算法代替手写循环。',
        points: [
          '序列容器：vector（连续、随机访问）、deque、list（双向链表）、array；关联容器：map/set（有序，树）、unordered_map/set（哈希，平均 O(1)）。',
          '迭代器是容器与算法之间的胶水，<code>begin/end</code> 构成半开区间 <code>[first, last)</code>。',
          '<code>&lt;algorithm&gt;</code>：sort、find_if、transform、remove_if、stable_sort；配合 lambda 写谓词。',
          'erase-remove 惯用法：<code>v.erase(std::remove_if(...), v.end())</code>，单独 remove 不会改变容器大小。',
          '<code>&lt;numeric&gt;</code> 的 accumulate / iota；C++20 ranges 让算法可组合、更不易越界。'
        ],
        code: `#include <algorithm>
#include <iostream>
#include <numeric>
#include <string>
#include <unordered_map>
#include <vector>

int main() {
    std::vector<int> v{5, 1, 9, 3, 7};
    std::sort(v.begin(), v.end(), [](int a, int b){ return a > b; });

    v.erase(std::remove_if(v.begin(), v.end(),
                           [](int x){ return x < 5; }), v.end());

    int total = std::accumulate(v.begin(), v.end(), 0);
    std::unordered_map<std::string, int> score{{"Ada", 95}, {"Linus", 90}};

    for (const auto& [k, val] : score)
        std::cout << k << ":" << val << " ";
    std::cout << " sum=" << total << "\\n";
}`,
        quiz: { q: '想按平均 O(1) 做「键 → 值」查找且不要求有序，选哪个？', options: ['std::map', 'std::unordered_map', 'std::vector', 'std::list'], answer: 1, explain: 'unordered_map 基于哈希表，平均 O(1) 查找但不保序；std::map 基于红黑树，O(log n) 且按键有序。' }
      },
      {
        id: 'memory', level: L['进阶'], time: '约 40 分钟',
        title: '智能指针、移动语义与 Rule of Zero',
        summary: '用 unique_ptr/shared_ptr 与移动语义写出异常安全、无泄漏的代码。',
        points: [
          '<code>std::unique_ptr</code> 独占所有权、不可拷贝可移动；<code>std::make_unique</code> 创建对象更安全。',
          '<code>std::shared_ptr</code> 引用计数共享所有权，<code>weak_ptr</code> 打破循环引用。',
          '右值引用 <code>T&amp;&amp;</code> 与 <code>std::move</code>（只是类型转换）启用移动构造/赋值，避免不必要深拷贝。',
          '移动后源对象处于「有效但未指定」状态，不要再依赖其旧值；移动操作尽量标 <code>noexcept</code>。',
          '优先让标准容器与智能指针管理资源（Rule of Zero），几乎不需要手写 new/delete。'
        ],
        code: `#include <iostream>
#include <memory>
#include <utility>
#include <vector>

struct Msg {
    std::string text;
    Msg(std::string s) : text(std::move(s)) { std::cout << "构造\\n"; }
    Msg(Msg&& o) noexcept : text(std::move(o.text)) { std::cout << "移动\\n"; }
    Msg(const Msg&) { std::cout << "拷贝\\n"; }
};

int main() {
    auto p = std::make_unique<Msg>("hello");
    std::cout << p->text << "\\n";

    std::vector<Msg> v;
    v.emplace_back("a");
    v.emplace_back("b");        // 扩容时 noexcept 移动构造生效

    std::shared_ptr<Msg> s = std::move(p);   // unique_ptr 可转为 shared_ptr
    std::cout << s.use_count() << " " << (p ? "有" : "空") << "\\n";
}`,
        quiz: { q: 'std::move(x) 实际做了什么？', options: ['把对象内容搬走并返回新对象', '只是把 x 转成右值引用，允许调用移动构造/赋值', '立刻释放 x 的内存', '开启多线程'], answer: 1, explain: 'std::move 是static_cast 到右值引用，本身不搬数据；真正的移动由随后调用的移动构造/赋值完成，之后源对象仍有效但值未指定。' }
      },
      {
        id: 'engineering', level: L['实战'], time: '约 40 分钟',
        title: '现代 C++ 与工程化',
        summary: 'CMake、单元测试、静态检查与常用 C++20 特性收尾。',
        points: [
          'CMake 最小配置：<code>cmake_minimum_required</code>、<code>project()</code>、<code>add_executable</code>、<code>target_compile_features(... cxx_std_20)</code>。',
          '用 <code>clang-format</code> 统一风格、<code>clang-tidy</code> 做静态检查，编译器开 <code>-Wall -Wextra -Wpedantic</code>。',
          '测试用 Catch2 / GoogleTest； sanitizer（ASan / UBSan）排查越界与未定义行为。',
          'C++20 常用特性：concepts、ranges、协程、<code>std::format</code>、<code>std::span</code>、<code>std::optional</code>、模块。',
          '接口设计原则：明确所有权（谁持有、谁只是观察）、优先值语义、用 const 表达不变性。'
        ],
        code: `# CMakeLists.txt 最小示例
# cmake_minimum_required(VERSION 3.20)
# project(learning LANGUAGES CXX)
# add_executable(app src/main.cpp)
# target_compile_features(app PRIVATE cxx_std_20)
# target_compile_options(app PRIVATE -Wall -Wextra -Wpedantic)

#include <format>
#include <iostream>
#include <optional>
#include <span>
#include <vector>

std::optional<double> mean(std::span<const int> xs) {
    if (xs.empty()) return std::nullopt;
    long long s = 0;
    for (int x : xs) s += x;
    return static_cast<double>(s) / xs.size();
}

int main() {
    std::vector<int> v{2, 4, 6};
    if (auto m = mean(v))
        std::cout << std::format("均值 = {:.2f}\\n", *m);
}`,
        quiz: { q: '表示「可能没有结果」的返回值，现代 C++ 最推荐？', options: ['返回 -1 之类的魔法值', '返回 nullptr 裸指针', 'std::optional<T>', '抛异常代替所有情况'], answer: 2, explain: 'std::optional<T> 明确表达「有值 or 无值」的语义，调用方必须显式检查，比魔法值更安全、比异常更适合正常的可缺省结果。' }
      }
    ],
    roadmap: [
      { title: '能编译', desc: '第 1–4 章：工具链、类型、控制流与函数，能写出并调试几百行的小程序。' },
      { title: '懂内存', desc: '第 5–6、11 章：指针引用、const、容器与智能指针，建立所有权与生命周期直觉。' },
      { title: '会抽象', desc: '第 7–10 章：类与 RAII、多态、模板、STL，学会用标准库组合而非重复造轮子。' },
      { title: '做工程', desc: '第 12 章 + 实战：CMake、单元测试、clang-tidy 与 sanitizer，交付可维护的项目。' }
    ]
  };
})();
