-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- ホスト: 127.0.0.1
-- 生成日時: 2026-02-03 08:02:05
-- サーバのバージョン： 10.4.32-MariaDB
-- PHP のバージョン: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- データベース: `secupro_db`
--

-- --------------------------------------------------------

--
-- テーブルの構造 `t_experiences`
--

CREATE TABLE `t_experiences` (
  `ID` int NOT NULL,
  `scenario_name` varchar(256) NOT NULL,
  `scenario_name_ja` varchar(256) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- テーブルのデータのダンプ `t_experiences`
--

INSERT INTO `t_experiences` (`ID`, `scenario_name`, `scenario_name_ja`) VALUES
(1, 'account_takeover', 'アカウント乗っ取り'),
(2, 'malware_infection', 'マルウェア感染'),
(3, 'personal_information_acquisition', '個人情報取得'),
(4, 'impersonation', 'なりすまし'),
(5, 'ransom_demand', '身代金要求'),
(6, 'oneclick_fraud', 'ワンクリック詐欺');

-- --------------------------------------------------------

--
-- テーブルの構造 `t_experience_records`
--

CREATE TABLE `t_experience_records` (
  `user_ID` varchar(20) NOT NULL,
  `scenario_ID` int NOT NULL,
  `score` int NOT NULL,
  `cleared_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- テーブルの構造 `t_explanations`
--

CREATE TABLE `t_explanations` (
  `ID` int NOT NULL,
  `category_name` varchar(256) NOT NULL,
  `category_name_ja` varchar(256) NOT NULL,
  `explain_text` varchar(1000) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- テーブルのデータのダンプ `t_explanations`
--

INSERT INTO `t_explanations` (`ID`, `category_name`, `category_name_ja`, `explain_text`) VALUES
(1, 'brute_force_attacks', 'ブルートフォース攻撃', '「下手な鉄砲も数撃ちゃ当たる」を地で行く、最も原始的かつ確実な手法です。\r\n仕組みは使える文字（数字、英大文字・小文字、記号）のあらゆる組み合わせを、「aaaa」「aaab」…と順番にすべて試します。\r\nパスワードの長さが短いと人間の思いつかないような文字の組み合わせでも短時間で解析されてしまいます。\r\nパスワードが長くて複雑なものでも、時間さえかければ理論上は必ず突破できますが、解析に膨大な時間（数百年単位など）が必要になります。'),
(2, 'password_list_attacks', 'パスワードリスト攻撃', '「パスワードの使い回し」を逆手に取った、非常に成功率の高い手法です。 \r\n仕組みはどこか他のサービスから流出したIDとパスワードのリストを入手し、それを使って別のサイトへログインを試みます。\r\n本物のパスワードでログインを試みるため、システムの防御をすり抜けやすく、複数のサイトで同じパスワードを使っているユーザーは攻撃を防ぐことが出来ません。 '),
(3, 'dictionary_attacks', 'ディクショナリ攻撃', '「よく使われる単語」を優先的に狙う、効率重視の手法です。\r\n仕組みは辞書に載っている単語や、人名、ペットの名前、あるいは「password」「123456」といったよくある単語のリスト（辞書）を使って試行します。\r\nブルートフォースのように無意味な文字列を試さないため、人間が思いつきそうなパスワードを設定している場合は短時間で解析されてしまいます。 '),
(4, 'Wi-Fi_eavesdropping', '公衆Wi-fiからの盗聴', NULL),
(5, 'data_theft_by_apps', '不正アプリによるデータ窃取', NULL),
(6, 'scareware', 'スケアウェア', NULL),
(7, 'oneclick_fraud', 'ワンクリック詐欺', NULL),
(8, 'phishing_scams', 'フィッシングメール', 'フィッシングメールとは、実在する有名な会社（銀行、クレジットカード会社、ショッピングサイトなど）を装った偽メールを送り、偽のサイトへ誘導して、ID・パスワード・クレジットカード番号などを盗み取る攻撃ですフィッシングメールの主な手口\r\n「２４時間以内に」「アカウントが停止せれます」[不正悪性巣を検知しました」といった言葉で緊急性を示し、不安をあおってきます。\r\n実在する有名な会社のロゴ、文章の書き方、メールのでデザオんをそのままコピーし、見た目だけでは本物か偽物か判断できないようにしてきます。'),
(9, 'springboard_attacks', '踏み台攻撃', 'あなたのパソコンをウイルスに感染させて乗っ取り、\r\nほかの人への攻撃をあなたがやったようにみせるのが踏み台攻撃です。\r\n攻撃元の特定を難しくするため、ログを残さないなど、足跡を消す工作をします。\r\nこれにより、所有者が知らないうちに犯罪に加担させられ、加害者とみなされてしまうリスクもあります。'),
(10, 'drive_by_download', 'ドライブバイダウンロード', 'サイトを閲覧しただけで不正プログラムがダウンロードされる攻撃をドライブバイダウンロードと言います。\r\nこれまでの攻撃は『URLクリックする』などのきっかけがありましたが、この攻撃は『ただサイトを見ただけ』でウイルスに感染します。その結果、個人情報を抜かれたり、他の端末へ感染を広げる踏み台とされる可能性があります。');

-- --------------------------------------------------------

--
-- テーブルの構造 `t_explanation_records`
--

CREATE TABLE `t_explanation_records` (
  `user_ID` varchar(20) NOT NULL,
  `category_ID` int NOT NULL,
  `cleared_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- テーブルの構造 `t_users`
--

CREATE TABLE `t_users` (
  `ID` varchar(20) NOT NULL,
  `password` varchar(255) NOT NULL,
  `create_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- ダンプしたテーブルのインデックス
--

--
-- テーブルのインデックス `t_experiences`
--
ALTER TABLE `t_experiences`
  ADD PRIMARY KEY (`ID`);

--
-- テーブルのインデックス `t_experience_records`
--
ALTER TABLE `t_experience_records`
  ADD PRIMARY KEY (`user_ID`,`scenario_ID`),
  ADD KEY `scenario_ID` (`scenario_ID`);

--
-- テーブルのインデックス `t_explanations`
--
ALTER TABLE `t_explanations`
  ADD PRIMARY KEY (`ID`);

--
-- テーブルのインデックス `t_explanation_records`
--
ALTER TABLE `t_explanation_records`
  ADD PRIMARY KEY (`user_ID`,`category_ID`),
  ADD KEY `category_ID` (`category_ID`);

--
-- テーブルのインデックス `t_users`
--
ALTER TABLE `t_users`
  ADD PRIMARY KEY (`ID`);

--
-- ダンプしたテーブルの AUTO_INCREMENT
--

--
-- テーブルの AUTO_INCREMENT `t_experiences`
--
ALTER TABLE `t_experiences`
  MODIFY `ID` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- テーブルの AUTO_INCREMENT `t_explanations`
--
ALTER TABLE `t_explanations`
  MODIFY `ID` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- ダンプしたテーブルの制約
--

--
-- テーブルの制約 `t_experience_records`
--
ALTER TABLE `t_experience_records`
  ADD CONSTRAINT `t_experience_records_ibfk_1` FOREIGN KEY (`user_ID`) REFERENCES `t_users` (`id`),
  ADD CONSTRAINT `t_experience_records_ibfk_2` FOREIGN KEY (`scenario_ID`) REFERENCES `t_experiences` (`ID`);

--
-- テーブルの制約 `t_explanation_records`
--
ALTER TABLE `t_explanation_records`
  ADD CONSTRAINT `t_explanation_records_ibfk_1` FOREIGN KEY (`user_ID`) REFERENCES `t_users` (`id`),
  ADD CONSTRAINT `t_explanation_records_ibfk_2` FOREIGN KEY (`category_ID`) REFERENCES `t_explanations` (`ID`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
