在此目录编写 `.tars` 接口文件，语法见[编写 IDL](https://github.com/TarsCloud/TarsDocs/blob/master/dev/tarsc/idl.md)。

将初始化时指定的 IDL 放在此目录。设置 TARSC_EXECUTABLE 为宿主机 tarsc 绝对路径后，在项目根目录运行 `npm run generate`，再编辑生成的 Imp 实现文件。未设置时使用 PATH 中的 [tars2node](https://github.com/tars-node/tars2node)。
