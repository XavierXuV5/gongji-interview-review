# 专题互动练习四十题

每组五道原创单选题，选定即显示解析。可只重做错题，也可重置整组。进度仅保留在当前页面，离开后重新开始。题量分布用于分组练习，不代表正式考试比例。

<script setup>
import PracticeSet from './.vitepress/theme/PracticeSet.vue'
import sets from './.vitepress/theme/questions.json'
</script>

## 国家时政与年度政策

<PracticeSet :questions="sets[0]" :start="1" />

回读[国家时政](/national)。

## 地方时政：广东与广州

<PracticeSet :questions="sets[1]" :start="6" />

回读[广东时政](/guangdong)、[广州时政](/guangzhou)。

## 民法与劳动合同

<PracticeSet :questions="sets[2]" :start="11" />

回读[民法](/civil)、[劳动法](/labor)。

## 行政法

<PracticeSet :questions="sets[3]" :start="16" />

回读[行政法](/admin-law)。

## 宪法与刑法

<PracticeSet :questions="sets[4]" :start="21" />

回读[宪法](/constitution)、[刑法](/criminal)。

## 政治与管理

<PracticeSet :questions="sets[5]" :start="26" />

回读[政治](/politics)、[管理](/management)。

## 经济与公文

<PracticeSet :questions="sets[6]" :start="31" />

回读[经济](/economy)、[公文](/writing)。

## 人文、历史与科技地理

<PracticeSet :questions="sets[7]" :start="36" />

回读[人文](/humanities)、[历史](/history)、[地理](/geography)、[科技](/technology)。
